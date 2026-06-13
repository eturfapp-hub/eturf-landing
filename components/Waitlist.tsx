"use client";

import { useState, type FormEvent } from "react";
import { Reveal } from "./Reveal";
import { Badge, PulseDot } from "./ui";

const benefits = [
  "Founding member badge on your profile, forever",
  "Exclusive early-access booking rates at launch venues",
  "First invites to beta testing with priority squads",
  "Direct line to the team — your feedback shapes the product",
];

export function Waitlist() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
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
                <PulseDot /> Launching Soon
              </Badge>
              <h2 className="mt-6 font-display text-4xl font-extrabold leading-[1.06] tracking-[-0.03em] text-white sm:text-5xl lg:text-[3.5rem]">
                Be among the first to experience{" "}
                <span className="text-gradient-lime">PitchPerfect BD</span>
              </h2>
              <p className="mt-6 max-w-xl text-lg leading-8 text-muted">
                We&apos;re onboarding venues and squads in Dhaka right now. Join the waitlist and
                help build the future of indoor sports booking in Bangladesh.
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
                    Welcome to the founding squad. We&apos;ll email you the moment beta access
                    opens in Dhaka.
                  </p>
                </div>
              ) : (
                <>
                  <h3 className="font-display text-xl font-bold text-white">Reserve your priority access</h3>
                  <p className="mt-2 text-sm text-muted">Takes 20 seconds. No spam — ever.</p>
                  <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-5">
                    <div>
                      <label htmlFor="wl-name" className="mb-2 block text-xs font-semibold uppercase tracking-wider text-white/50">
                        Full name
                      </label>
                      <input
                        id="wl-name"
                        name="name"
                        type="text"
                        required
                        placeholder="Your name"
                        className="w-full rounded-xl bg-container px-4 py-3.5 text-[15px] text-white placeholder:text-white/30 outline-none ring-1 ring-transparent transition focus:ring-2 focus:ring-primary/60"
                      />
                    </div>
                    <div>
                      <label htmlFor="wl-email" className="mb-2 block text-xs font-semibold uppercase tracking-wider text-white/50">
                        Email address
                      </label>
                      <input
                        id="wl-email"
                        name="email"
                        type="email"
                        required
                        placeholder="you@example.com"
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
                        defaultValue="player"
                        className="w-full appearance-none rounded-xl bg-container px-4 py-3.5 text-[15px] text-white outline-none ring-1 ring-transparent transition focus:ring-2 focus:ring-primary/60"
                      >
                        <option value="player">Player / Squad Leader</option>
                        <option value="owner">Venue Owner / Manager</option>
                        <option value="both">Both</option>
                      </select>
                    </div>
                    <button
                      type="submit"
                      className="mt-2 rounded-full bg-lime py-4 font-display text-base font-extrabold text-on-lime transition-all duration-300 glow-lime hover:brightness-110 hover:scale-[1.01] active:scale-[0.99]"
                    >
                      Get Early Access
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
