import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

interface SubscribePayload {
  email?: unknown;
  name?: unknown;
  topics?: unknown;
  source?: unknown;
  website?: unknown; // Honeypot anti-spam field
}

interface StoredSubscriber {
  email: string;
  name: string;
  topics: string[];
  source: string;
  subscribedAt: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const ALLOWED_TOPICS = new Set(["comics", "digital-products", "all-lab"]);

function sanitizeTopics(raw: unknown): string[] {
  if (!Array.isArray(raw)) return ["comics"];
  const filtered = raw
    .filter((item): item is string => typeof item === "string")
    .map((item) => item.trim().toLowerCase())
    .filter((item) => ALLOWED_TOPICS.has(item));
  return filtered.length > 0 ? Array.from(new Set(filtered)) : ["comics"];
}

async function saveToLocalDevFile(record: StoredSubscriber): Promise<{ duplicate: boolean }> {
  const dataDir = path.join(process.cwd(), ".data");
  const filePath = path.join(dataDir, "subscribers.json");

  await fs.mkdir(dataDir, { recursive: true });

  let existing: StoredSubscriber[] = [];
  try {
    const raw = await fs.readFile(filePath, "utf-8");
    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      existing = parsed.filter(
        (item): item is StoredSubscriber =>
          typeof item === "object" &&
          item !== null &&
          typeof (item as StoredSubscriber).email === "string"
      );
    }
  } catch {
    existing = [];
  }

  const alreadyExists = existing.some(
    (entry) => entry.email.toLowerCase() === record.email.toLowerCase()
  );

  if (alreadyExists) {
    const updated = existing.map((entry) =>
      entry.email.toLowerCase() === record.email.toLowerCase()
        ? {
            ...entry,
            name: record.name || entry.name,
            topics: Array.from(new Set([...entry.topics, ...record.topics])),
          }
        : entry
    );
    await fs.writeFile(filePath, JSON.stringify(updated, null, 2), "utf-8");
    return { duplicate: true };
  }

  existing.push(record);
  await fs.writeFile(filePath, JSON.stringify(existing, null, 2), "utf-8");
  return { duplicate: false };
}

export async function POST(request: Request) {
  let body: SubscribePayload;
  try {
    body = (await request.json()) as SubscribePayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  // Honeypot check: silently accept bots without writing anything
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json({
      ok: true,
      message: "You're on the list! Watch your inbox for future updates.",
    });
  }

  const rawEmail = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  if (!rawEmail || rawEmail.length > 254 || !EMAIL_REGEX.test(rawEmail)) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  const name =
    typeof body.name === "string" ? body.name.trim().slice(0, 80) : "";
  const topics = sanitizeTopics(body.topics);
  const source =
    typeof body.source === "string" && body.source.trim()
      ? body.source.trim().slice(0, 60)
      : "comics";

  const record: StoredSubscriber = {
    email: rawEmail,
    name,
    topics,
    source,
    subscribedAt: new Date().toISOString(),
  };

  // 1. Resend Audiences integration
  const resendApiKey = process.env.RESEND_API_KEY;
  const resendAudienceId = process.env.RESEND_AUDIENCE_ID;
  if (resendApiKey && resendAudienceId) {
    try {
      const res = await fetch(
        `https://api.resend.com/audiences/${encodeURIComponent(resendAudienceId)}/contacts`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${resendApiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: record.email,
            first_name: record.name || undefined,
            unsubscribed: false,
          }),
        }
      );

      if (!res.ok) {
        const errText = await res.text();
        console.error("[Subscribe][Resend] API error:", res.status, errText);
        return NextResponse.json(
          { ok: false, error: "Could not register subscription right now. Please try again." },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        provider: "resend",
        message: "You're subscribed! We'll email you whenever new comics or editions drop.",
      });
    } catch (err) {
      console.error("[Subscribe][Resend] Network error:", err);
      return NextResponse.json(
        { ok: false, error: "Subscription service unreachable. Please try again." },
        { status: 502 }
      );
    }
  }

  // 2. Buttondown integration
  const buttondownKey = process.env.BUTTONDOWN_API_KEY;
  if (buttondownKey) {
    try {
      const res = await fetch("https://api.buttondown.com/v1/subscribers", {
        method: "POST",
        headers: {
          Authorization: `Token ${buttondownKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email_address: record.email,
          tags: record.topics,
          metadata: {
            name: record.name,
            source: record.source,
          },
        }),
      });

      if (res.status === 409) {
        return NextResponse.json({
          ok: true,
          provider: "buttondown",
          message: "You're already on the list! Watch your inbox for upcoming issues.",
        });
      }

      if (!res.ok) {
        const errText = await res.text();
        console.error("[Subscribe][Buttondown] API error:", res.status, errText);
        return NextResponse.json(
          { ok: false, error: "Could not register subscription right now. Please try again." },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        provider: "buttondown",
        message: "You're subscribed! We'll email you whenever new comics or editions drop.",
      });
    } catch (err) {
      console.error("[Subscribe][Buttondown] Network error:", err);
      return NextResponse.json(
        { ok: false, error: "Subscription service unreachable. Please try again." },
        { status: 502 }
      );
    }
  }

  // 3. Generic Webhook integration (Google Apps Script / Formspree / n8n / Zapier)
  const webhookUrl = process.env.SUBSCRIBE_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      const res = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(record),
      });

      if (!res.ok) {
        console.error("[Subscribe][Webhook] Error status:", res.status);
        return NextResponse.json(
          { ok: false, error: "Could not forward subscription right now. Please try again." },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        provider: "webhook",
        message: "You're subscribed! Watch your inbox for future updates.",
      });
    } catch (err) {
      console.error("[Subscribe][Webhook] Network error:", err);
      return NextResponse.json(
        { ok: false, error: "Subscription webhook unreachable. Please try again." },
        { status: 502 }
      );
    }
  }

  // 4. Local development file persistence (when running locally without an external provider)
  if (!process.env.VERCEL && process.env.NODE_ENV !== "production") {
    try {
      const { duplicate } = await saveToLocalDevFile(record);
      return NextResponse.json({
        ok: true,
        provider: "local-dev",
        message: duplicate
          ? "Updated your local subscription preferences in .data/subscribers.json."
          : "Subscribed locally! Saved to .data/subscribers.json (add a provider env var for Vercel).",
      });
    } catch (err) {
      console.error("[Subscribe][Local] Write failed:", err);
    }
  }

  // 5. Production without a configured mailing list provider yet
  return NextResponse.json(
    {
      ok: false,
      notConfigured: true,
      error:
        "Email list provider is not connected on the server yet. Use the direct email button below so we can add you manually!",
    },
    { status: 503 }
  );
}
