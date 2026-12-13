"use client";

import React, { useState } from "react";
import { Bell, CheckCircle2, Mail, Send, AlertCircle } from "lucide-react";
import { labAudio } from "@/components/LabAudio";

const TOPIC_OPTIONS = [
  { id: "comics", label: "Comic Books & Zines" },
  { id: "digital-products", label: "Digital Products" },
  { id: "all-lab", label: "All Lab Releases" },
] as const;

export default function ComicSubscribeBox() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [website, setWebsite] = useState(""); // Honeypot
  const [topics, setTopics] = useState<string[]>(["comics", "digital-products"]);
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error" | "not-configured"
  >("idle");
  const [feedback, setFeedback] = useState("");

  const toggleTopic = (topicId: string) => {
    labAudio.playBlip(580);
    setTopics((prev) =>
      prev.includes(topicId)
        ? prev.length > 1
          ? prev.filter((id) => id !== topicId)
          : prev
        : [...prev, topicId]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setStatus("submitting");
    setFeedback("");
    labAudio.playBlip(640);

    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          name: name.trim(),
          topics,
          source: "comics-page",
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
        setFeedback(
          data.message || "You're on the comic dispatch list! Stay tuned for The Sunday Chronicle (Issue #01)."
        );
        setEmail("");
        setName("");
        return;
      }

      if (data.notConfigured) {
        setStatus("not-configured");
        setFeedback(
          data.error ||
            "Mailing list server provider is not connected yet. Use the direct email link below to join!"
        );
        return;
      }

      setStatus("error");
      setFeedback(data.error || "Could not subscribe right now. Please try again.");
    } catch {
      setStatus("error");
      setFeedback("Network error while subscribing. Please try again.");
    }
  };

  const mailtoFallbackHref = `mailto:studiobasics.lab@gmail.com?subject=${encodeURIComponent(
    "Subscribe me to Hari's Lab Comics & Updates"
  )}&body=${encodeURIComponent(
    `Hi Hari,\n\nPlease add my email (${email || "your-email@example.com"}) to the update list for: ${topics.join(", ")}.\n\nName: ${name || "Reader"}`
  )}`;

  return (
    <div className="comic-panel bg-[#E0F2FE] p-6 sm:p-8 relative overflow-hidden">
      <div className="absolute inset-0 comic-dots-overlay opacity-20 pointer-events-none" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
        {/* Left Pitch & Speech Bubble */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-1 bg-[#E11D48] text-[#FFFDF7] border-2 border-[#141414] comic-mono text-[10px] font-bold uppercase shadow-[2px_2px_0px_#141414]">
              ISSUE ALERT DISPATCH
            </span>
            <span className="comic-title text-sm text-[#141414] comic-sfx-tag bg-[#FACC15] px-2 py-0.5 border-2 border-[#141414]">
              ZERO SPAM!
            </span>
          </div>

          <h2
            id="subscribe-heading"
            className="comic-title text-3xl sm:text-4xl text-[#141414] leading-none"
          >
            Never Miss a New Comic Drop
          </h2>

          <div className="comic-speech-bubble p-4">
            <p className="comic-hand text-xl font-bold text-[#141414] leading-snug">
              &ldquo;Join the mailing list and get an alert the moment a new comic issue, zine, or digital product goes live!&rdquo;
            </p>
          </div>

          <div className="comic-caption-box px-3.5 py-2.5 inline-block">
            <p className="comic-typewriter text-xs text-[#141414]">
              ONLY REAL RELEASES • UNSUBSCRIBE ANYTIME
            </p>
          </div>
        </div>

        {/* Right Form Card */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="border-[3px] border-[#141414] bg-[#FFFDF7] p-5 sm:p-6 shadow-[6px_6px_0px_#141414] space-y-4"
          >
            {/* Honeypot hidden field */}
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

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label
                  htmlFor="comic-sub-name"
                  className="block comic-mono text-[11px] font-bold uppercase text-[#141414] mb-1.5"
                >
                  First Name (Optional)
                </label>
                <input
                  id="comic-sub-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Alex"
                  maxLength={80}
                  className="w-full px-3.5 py-2.5 bg-[#FBF5E6] border-[2.5px] border-[#141414] comic-mono text-xs text-[#141414] placeholder:text-[#71717a] focus:outline-none focus:bg-[#FEFCE8]"
                />
              </div>

              <div>
                <label
                  htmlFor="comic-sub-email"
                  className="block comic-mono text-[11px] font-bold uppercase text-[#141414] mb-1.5"
                >
                  Email Address *
                </label>
                <input
                  id="comic-sub-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  maxLength={254}
                  className="w-full px-3.5 py-2.5 bg-[#FBF5E6] border-[2.5px] border-[#141414] comic-mono text-xs text-[#141414] placeholder:text-[#71717a] focus:outline-none focus:bg-[#FEFCE8]"
                />
              </div>
            </div>

            {/* Topic Checkboxes */}
            <div>
              <span className="block comic-mono text-[11px] font-bold uppercase text-[#141414] mb-2">
                Send Me Updates About:
              </span>
              <div className="flex flex-wrap gap-2">
                {TOPIC_OPTIONS.map((topic) => {
                  const selected = topics.includes(topic.id);
                  return (
                    <button
                      key={topic.id}
                      type="button"
                      onClick={() => toggleTopic(topic.id)}
                      className={`px-3 py-1.5 border-2 border-[#141414] comic-mono text-[11px] font-bold transition cursor-pointer ${
                        selected
                          ? "bg-[#FACC15] text-[#141414] shadow-[2px_2px_0px_#141414]"
                          : "bg-[#FFFDF7] text-[#52525b] hover:bg-[#F2E8CF]"
                      }`}
                    >
                      {selected ? "✓ " : "+ "}
                      {topic.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-1 flex flex-wrap items-center gap-3">
              <button
                type="submit"
                disabled={status === "submitting"}
                className="comic-btn inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#E11D48] hover:bg-[#BE123C] disabled:opacity-60 text-[#FFFDF7] comic-title text-sm tracking-wide cursor-pointer"
              >
                {status === "submitting" ? (
                  <>
                    <Bell className="w-4 h-4 animate-bounce" />
                    <span>Joining Dispatch...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Subscribe for Issue Alerts</span>
                  </>
                )}
              </button>
            </div>

            {/* Status Feedback */}
            {status === "success" && (
              <div className="p-3.5 border-2 border-[#141414] bg-[#DCFCE7] flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5" />
                <p className="comic-mono text-xs font-bold text-[#141414]">
                  {feedback}
                </p>
              </div>
            )}

            {status === "error" && (
              <div className="p-3.5 border-2 border-[#141414] bg-[#FEE2E2] flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 text-[#B91C1C] shrink-0 mt-0.5" />
                <p className="comic-mono text-xs font-bold text-[#141414]">
                  {feedback}
                </p>
              </div>
            )}

            {status === "not-configured" && (
              <div className="p-3.5 border-2 border-[#141414] bg-[#FEF9C3] space-y-2.5">
                <div className="flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-[#141414] shrink-0 mt-0.5" />
                  <p className="comic-mono text-xs font-bold text-[#141414]">
                    {feedback}
                  </p>
                </div>
                <a
                  href={mailtoFallbackHref}
                  className="comic-btn inline-flex items-center gap-2 px-4 py-2 bg-[#141414] text-[#FACC15] comic-mono text-xs font-bold"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Join via Direct Email</span>
                </a>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
