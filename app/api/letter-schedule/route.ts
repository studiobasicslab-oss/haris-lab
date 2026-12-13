import { NextResponse } from "next/server";
import { promises as fs } from "node:fs";
import path from "node:path";

interface LetterSchedulePayload {
  email?: unknown;
  salutation?: unknown;
  body?: unknown;
  signOff?: unknown;
  deliverOn?: unknown;
  travelerName?: unknown;
  website?: unknown; // Honeypot anti-spam field
}

interface StoredScheduledLetter {
  id: string;
  email: string;
  travelerName: string;
  salutation: string;
  body: string;
  signOff: string;
  deliverOn: string;
  createdAt: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

function daysBetweenIso(fromIso: string, toIso: string): number {
  const from = new Date(`${fromIso}T12:00:00Z`).getTime();
  const to = new Date(`${toIso}T12:00:00Z`).getTime();
  return Math.round((to - from) / (1000 * 60 * 60 * 24));
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

async function saveLetterLocally(record: StoredScheduledLetter): Promise<void> {
  const dataDir = path.join(process.cwd(), ".data");
  const filePath = path.join(dataDir, "december-letters.json");
  await fs.mkdir(dataDir, { recursive: true });

  let existing: StoredScheduledLetter[] = [];
  try {
    const raw = await fs.readFile(filePath, "utf-8");
    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      existing = parsed as StoredScheduledLetter[];
    }
  } catch {
    existing = [];
  }

  existing.push(record);
  await fs.writeFile(filePath, JSON.stringify(existing, null, 2), "utf-8");
}

export async function POST(request: Request) {
  let payload: LetterSchedulePayload;
  try {
    payload = (await request.json()) as LetterSchedulePayload;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request payload." }, { status: 400 });
  }

  // Honeypot anti-spam trap
  if (typeof payload.website === "string" && payload.website.trim().length > 0) {
    return NextResponse.json({
      ok: true,
      message: "Letter sealed.",
    });
  }

  const email = typeof payload.email === "string" ? payload.email.trim().toLowerCase() : "";
  if (!email || email.length > 254 || !EMAIL_REGEX.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  const body = typeof payload.body === "string" ? payload.body.trim().slice(0, 12000) : "";
  if (!body) {
    return NextResponse.json(
      { ok: false, error: "Please write your letter before scheduling email delivery." },
      { status: 400 }
    );
  }

  const salutation =
    typeof payload.salutation === "string" && payload.salutation.trim()
      ? payload.salutation.trim().slice(0, 120)
      : "Dear December Me,";
  const signOff =
    typeof payload.signOff === "string" && payload.signOff.trim()
      ? payload.signOff.trim().slice(0, 200)
      : "With hope & curiosity,\nJanuary Me";
  const travelerName =
    typeof payload.travelerName === "string" && payload.travelerName.trim()
      ? payload.travelerName.trim().slice(0, 80)
      : "Explorer";

  const rawDeliverOn = typeof payload.deliverOn === "string" ? payload.deliverOn.trim() : "2027-12-31";
  const deliverOn = DATE_REGEX.test(rawDeliverOn) ? rawDeliverOn : "2027-12-31";

  const record: StoredScheduledLetter = {
    id: `ltr-${Date.now().toString(36)}`,
    email,
    travelerName,
    salutation,
    body,
    signOff,
    deliverOn,
    createdAt: new Date().toISOString(),
  };

  // 1. Custom Scheduled-Email Webhook (Google Apps Script / n8n / Zapier / Make)
  const letterWebhookUrl = process.env.LETTER_WEBHOOK_URL;
  if (letterWebhookUrl) {
    try {
      const res = await fetch(letterWebhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(record),
      });
      if (!res.ok) {
        return NextResponse.json(
          { ok: false, error: "Could not reach the letter scheduling service. Please try again." },
          { status: 502 }
        );
      }
      return NextResponse.json({
        ok: true,
        provider: "webhook",
        deliverOn,
        message: `Your letter has been scheduled for delivery to ${email} on ${deliverOn}!`,
      });
    } catch (err) {
      console.error("[LetterSchedule][Webhook] Error:", err);
      return NextResponse.json(
        { ok: false, error: "Letter scheduling webhook unreachable. Please try again." },
        { status: 502 }
      );
    }
  }

  // 2. Resend Scheduled Email (supports native scheduled_at up to 30 days ahead)
  const resendApiKey = process.env.RESEND_API_KEY;
  const resendFrom = process.env.RESEND_FROM_EMAIL;
  if (resendApiKey && resendFrom) {
    const todayIso = new Date().toISOString().slice(0, 10);
    const daysAhead = daysBetweenIso(todayIso, deliverOn);

    if (daysAhead >= 0 && daysAhead <= 30) {
      try {
        const scheduledAt = daysAhead === 0 ? undefined : `${deliverOn}T09:00:00Z`;
        const htmlBody = `
          <div style="font-family: Georgia, serif; background:#f6efe0; padding:28px; color:#27221c;">
            <div style="max-width:600px; margin:0 auto; background:#fcf8ef; border:2px dashed #7a2838; border-radius:14px; padding:28px;">
              <p style="font-size:11px; letter-spacing:2px; text-transform:uppercase; color:#b85d3b; margin:0 0 8px;">
                2027 – The Life Adventure Journal · Time Capsule
              </p>
              <h1 style="color:#244738; margin:0 0 18px; font-size:24px;">${escapeHtml(salutation)}</h1>
              <div style="white-space:pre-wrap; line-height:1.65; font-size:16px;">${escapeHtml(body)}</div>
              <p style="white-space:pre-wrap; color:#244738; margin-top:22px; font-style:italic;">${escapeHtml(signOff)}</p>
            </div>
          </div>
        `;

        const res = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${resendApiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: resendFrom,
            to: [email],
            subject: `Your 2027 Letter to December Me (${deliverOn})`,
            html: htmlBody,
            ...(scheduledAt ? { scheduled_at: scheduledAt } : {}),
          }),
        });

        if (!res.ok) {
          const errText = await res.text();
          console.error("[LetterSchedule][Resend] API error:", res.status, errText);
          return NextResponse.json(
            { ok: false, error: "Could not schedule email with Resend right now." },
            { status: 502 }
          );
        }

        return NextResponse.json({
          ok: true,
          provider: "resend",
          deliverOn,
          message: `Scheduled with Resend! Your letter will arrive at ${email} on ${deliverOn}.`,
        });
      } catch (err) {
        console.error("[LetterSchedule][Resend] Network error:", err);
        return NextResponse.json(
          { ok: false, error: "Email scheduler unreachable. Please try again." },
          { status: 502 }
        );
      }
    }
  }

  // 3. Local dev fallback (for local testing without external email provider)
  if (!process.env.VERCEL && process.env.NODE_ENV !== "production") {
    try {
      await saveLetterLocally(record);
      return NextResponse.json({
        ok: true,
        provider: "local-dev",
        deliverOn,
        message: `Saved locally in .data/december-letters.json for ${email} (${deliverOn}). Connect LETTER_WEBHOOK_URL in Vercel to send live emails.`,
      });
    } catch (err) {
      console.error("[LetterSchedule][Local] Write failed:", err);
    }
  }

  // 4. Production without a year-ahead scheduler configured yet
  return NextResponse.json(
    {
      ok: false,
      notConfigured: true,
      error:
        "Scheduled email delivery isn't connected on the server yet. Your letter is safely sealed in this browser—download the 31 Dec 2027 Calendar Reminder below so you won't forget to unseal it!",
    },
    { status: 503 }
  );
}
