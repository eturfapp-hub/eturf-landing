"use client";

import { useState, type FormEvent } from "react";
import { Reveal } from "./Reveal";
import { Badge, PulseDot } from "./ui";

const benefits = [
  "Priority notification when launch opens in Sylhet",
  "Exclusive early-access updates for our pitch booking solution",
  "First access to fast slot reservations with priority squads",
  "Direct line to the team — your feedback shapes the solution",
];

export function Waitlist() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "player",
    phone: "",
    consent: false,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg("");

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.message || "Failed to submit. Please try again.");
      }

      setSubmitted(true);
    } catch (err) {
      setErrorMsg(err instanceof Error && err.message ? err.message : "Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section id="waitlist" className="relative overflow-hidden border-t border-white/[0.05]">
      {/* Distinct backdrop for this section */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 110%, rgba(204,255,0,0.10), transparent 60%), radial-gradient(ellipse 50% 40% at 50% 0%, rgba(172,244,164,0.05), transparent 70%)",
        }}
        aria-hidden="true"
      />
      <div className="bg-grid-faint absolute inset-0" aria-hidden="true" />

      <div className="relative mx-auto max-w-[1280px] px-5 py-[120px] lg:px-10">
        <div className="grid items-center gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          {/* Left — pitch */}
          <Reveal>
            <div>
              <Badge tone="lime">
                <PulseDot /> Launching Soon in Sylhet
              </Badge>
              <h2 className="mt-6 font-display text-4xl font-extrabold leading-[1.06] tracking-[-0.03em] text-white sm:text-5xl lg:text-[3.5rem]">
                Be among the first to access Sylhet&apos;s premier{" "}
                <span className="text-gradient-lime">indoor sports solution</span>
              </h2>
              <p className="mt-6 max-w-xl text-lg leading-8 text-muted">
                We&apos;re onboarding founding venues and squads in Sylhet right now. Join the waitlist and
                get priority access to a seamless, hassle-free booking solution.
              </p>
              <ul className="mt-10 flex flex-col gap-4">
                {benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3 text-[15px] leading-7 text-on-surface/85">
                    <span className="mt-1.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-lime/15">
                      <svg className="h-2.5 w-2.5 text-lime" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path d="m5 13 4 4L19 7" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                      </svg>
                    </span>
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Right — form */}
          <Reveal delay={0.15}>
            <div className="glass rounded-[2rem] p-8 sm:p-10">
              {submitted ? (
                <div className="flex flex-col items-center py-12 text-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-lime/15">
                    <svg className="h-8 w-8 text-lime" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="m5 13 4 4L19 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                    </svg>
                  </span>
                  <h3 className="mt-6 font-display text-2xl font-extrabold text-white">You&apos;re on the list!</h3>
                  <p className="mt-3 max-w-sm text-[15px] leading-7 text-muted">
                    Welcome to the waitlist! We&apos;ve sent a confirmation email to your inbox and will notify you the moment early access opens in Sylhet.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: "", email: "", role: "player", phone: "", consent: false });
                    }}
                    className="mt-6 text-xs text-lime underline hover:text-white transition-colors"
                  >
                    Register another squad member
                  </button>
                </div>
              ) : (
                <>
                  <h3 className="font-display text-xl font-bold text-white">Reserve your priority solution access</h3>
                  <p className="mt-2 text-sm text-muted">Takes 20 seconds. Instant email confirmation.</p>

                  {errorMsg && (
                    <div className="mt-4 rounded-xl bg-red-500/10 border border-red-500/30 p-3.5 text-xs text-red-300">
                      {errorMsg}
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
                    <div>
                      <label htmlFor="wl-name" className="mb-2 block text-xs font-semibold uppercase tracking-wider text-white/50">
                        Full name *
                      </label>
                      <input
                        id="wl-name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Your name"
                        className="w-full rounded-xl bg-container px-4 py-3.5 text-[15px] text-white placeholder:text-white/30 outline-none ring-1 ring-transparent transition focus:ring-2 focus:ring-primary/60"
                      />
                    </div>
                    <div>
                      <label htmlFor="wl-email" className="mb-2 block text-xs font-semibold uppercase tracking-wider text-white/50">
                        Email address *
                      </label>
                      <input
                        id="wl-email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="you@example.com"
                        className="w-full rounded-xl bg-container px-4 py-3.5 text-[15px] text-white placeholder:text-white/30 outline-none ring-1 ring-transparent transition focus:ring-2 focus:ring-primary/60"
                      />
                    </div>
                    <div>
                      <label htmlFor="wl-phone" className="mb-2 block text-xs font-semibold uppercase tracking-wider text-white/50">
                        Phone / WhatsApp <span className="text-white/30 font-normal lowercase">(optional)</span>
                      </label>
                      <input
                        id="wl-phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+880 1700 000000"
                        className="w-full rounded-xl bg-container px-4 py-3.5 text-[15px] text-white placeholder:text-white/30 outline-none ring-1 ring-transparent transition focus:ring-2 focus:ring-primary/60"
                      />
                    </div>
                    <div>
                      <label htmlFor="wl-role" className="mb-2 block text-xs font-semibold uppercase tracking-wider text-white/50">
                        I am a…
                      </label>
                      <select
                        id="wl-role"
                        name="role"
                        value={formData.role}
                        onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                        className="w-full appearance-none rounded-xl bg-container px-4 py-3.5 text-[15px] text-white outline-none ring-1 ring-transparent transition focus:ring-2 focus:ring-primary/60"
                      >
                        <option value="player">Player / Squad Leader</option>
                        <option value="owner">Venue Owner / Manager</option>
                        <option value="both">Both</option>
                      </select>
                    </div>
                    <div className="flex items-start gap-3">
                      <input
                        id="wl-consent"
                        name="consent"
                        type="checkbox"
                        required
                        checked={formData.consent}
                        onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
                        className="mt-1 h-5 w-5 shrink-0 accent-[#ccff00]"
                      />
                      <label htmlFor="wl-consent" className="text-[13px] leading-6 text-white/60">
                        I agree to the{" "}
                        <a href="/privacy" target="_blank" rel="noopener noreferrer" className="text-lime underline hover:text-white">Privacy Policy</a>
                        {" "}and to being contacted by eTurf about the launch.
                      </label>
                    </div>
                    <button
                      type="submit"
                      disabled={isSubmitting || !formData.consent}
                      className="mt-2 flex items-center justify-center rounded-full bg-lime py-4 font-display text-base font-extrabold text-on-lime transition-all duration-300 glow-lime hover:brightness-110 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <span className="flex items-center gap-2">
                          <svg className="animate-spin h-5 w-5 text-black" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          Reserving your spot...
                        </span>
                      ) : (
                        "Get Early Access to the Solution"
                      )}
                    </button>
                    <p className="text-center text-xs text-white/35">
                      By joining you agree to receive launch updates. Unsubscribe anytime.
                    </p>
                  </form>
                </>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
