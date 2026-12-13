"use client";

import React, { useState } from "react";
import { BellRing, CheckCircle2, AlertCircle, Mail, Send } from "lucide-react";
import { labAudio } from "./LabAudio";

interface LabSubscribeCardProps {
  source?: string;
  defaultTopics?: string[];
  heading?: string;
  description?: string;
}

export default function LabSubscribeCard({
  source = "home-lab",
  defaultTopics = ["comics", "digital-products", "all-lab"],
  heading = "Stay in the Loop — Lab & Comic Dispatch",
  description = "Get notified when new comic books, digital editions, games, and studio projects launch at Hari's Lab.",
}: LabSubscribeCardProps) {
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [topics, setTopics] = useState<string[]>(defaultTopics);
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error" | "not-configured"
  >("idle");
  const [feedback, setFeedback] = useState("");

  const topicChoices = [
    { id: "comics", label: "Comic Books" },
    { id: "digital-products", label: "Digital Products" },
    { id: "all-lab", label: "All Lab Updates" },
  ];

  const toggleTopic = (id: string) => {
    labAudio.playBlip(560);
    setTopics((prev) =>
      prev.includes(id)
        ? prev.length > 1
          ? prev.filter((item) => item !== id)
          : prev
        : [...prev, id]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setStatus("submitting");
    setFeedback("");
    labAudio.playBlip(620);

    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          topics,
          source,
          website,
        }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        notConfigured?: boolean;
        message?: string;
        error?: string;
      };

      if (res.ok && data.ok) {
        labAudio.playChime();
        setStatus("success");
        setFeedback(data.message || "You're subscribed to Hari's Lab updates!");
        setEmail("");
        return;
      }

      if (data.notConfigured) {
        setStatus("not-configured");
        setFeedback(
          data.error ||
            "Mailing list provider isn't connected yet. Click below to join via email!"
        );
        return;
      }

      setStatus("error");
      setFeedback(data.error || "Unable to subscribe right now. Please try again.");
    } catch {
      setStatus("error");
      setFeedback("Network error while subscribing. Please try again.");
    }
  };

  const mailtoHref = `mailto:studiobasics.lab@gmail.com?subject=${encodeURIComponent(
    "Subscribe me to Hari's Lab Updates"
  )}&body=${encodeURIComponent(
    `Hi Hari,\n\nPlease subscribe ${email || "my email"} to updates for: ${topics.join(", ")}.`
  )}`;

  return (
    <section
      aria-label="Email subscription"
      className="mb-14 rounded-3xl border border-[var(--border)] bg-[var(--card-bg)] backdrop-blur-2xl p-6 sm:p-8 relative overflow-hidden"
    >
      <div className="absolute -top-12 -right-12 w-56 h-56 rounded-full bg-[var(--accent)]/10 blur-3xl pointer-events-none" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-6 space-y-2.5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel text-[11px] font-telemetry text-[var(--accent)]">
            <BellRing className="w-3.5 h-3.5" />
            <span>RELEASE ALERTS • NO SPAM</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl text-[var(--text-main)] leading-tight">
            {heading}
          </h2>
          <p className="font-sans-modern text-xs sm:text-sm text-[var(--text-sub)] leading-relaxed">
            {description}
          </p>
        </div>

        <div className="lg:col-span-6">
          <form onSubmit={handleSubmit} className="space-y-3">
            <input
              type="text"
              name="website"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
              aria-hidden="true"
            />

            <div className="flex flex-wrap gap-2">
              {topicChoices.map((choice) => {
                const active = topics.includes(choice.id);
                return (
                  <button
                    key={choice.id}
                    type="button"
                    onClick={() => toggleTopic(choice.id)}
                    className={`px-3 py-1 rounded-full text-[11px] font-telemetry border transition cursor-pointer ${
                      active
                        ? "bg-[var(--accent)]/15 border-[var(--accent)] text-[var(--accent)] font-semibold"
                        : "bg-[var(--card-hover-bg)] border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text-main)]"
                    }`}
                  >
                    {active ? "✓ " : "+ "}
                    {choice.label}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address..."
                aria-label="Email address for updates"
                maxLength={254}
                className="flex-1 px-4 py-2.5 rounded-xl glass-panel text-xs sm:text-sm font-telemetry text-[var(--text-main)] placeholder-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] transition"
              />
              <button
                type="submit"
                disabled={status === "submitting"}
                className="shrink-0 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--accent)] text-[#090a0f] font-telemetry font-bold text-xs uppercase tracking-wider hover:opacity-90 disabled:opacity-60 transition cursor-pointer shadow-[0_0_16px_var(--accent-glow)]"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{status === "submitting" ? "Joining..." : "Subscribe"}</span>
              </button>
            </div>

            {status === "success" && (
              <div className="flex items-center gap-2 text-xs font-telemetry text-emerald-400">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{feedback}</span>
              </div>
            )}

            {status === "error" && (
              <div className="flex items-center gap-2 text-xs font-telemetry text-rose-400">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{feedback}</span>
              </div>
            )}

            {status === "not-configured" && (
              <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs font-telemetry text-amber-200">
                <span>{feedback}</span>
                <a
                  href={mailtoHref}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-400 text-[#090a0f] font-bold hover:opacity-90"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Join via Email</span>
                </a>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
