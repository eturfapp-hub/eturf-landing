"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./ui";

const steps = [
  {
    num: "01",
    title: "Find Venue",
    desc: "Browse curated, verified facilities near you with intelligent filters for sport, price, and distance.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
        <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
        <path d="m16.5 16.5 4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
    preview: (
      <div className="flex flex-col gap-1.5">
        <div className="flex items-center gap-2 rounded-lg bg-white/[0.06] px-2.5 py-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          <span className="h-1.5 w-16 rounded-full bg-white/20" />
        </div>
        <div className="flex items-center gap-2 rounded-lg border border-lime/30 bg-lime/[0.08] px-2.5 py-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-lime" />
          <span className="h-1.5 w-20 rounded-full bg-white/30" />
        </div>
        <div className="flex items-center gap-2 rounded-lg bg-white/[0.06] px-2.5 py-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          <span className="h-1.5 w-12 rounded-full bg-white/20" />
        </div>
      </div>
    ),
  },
  {
    num: "02",
    title: "Choose Slot",
    desc: "A real-time availability engine. No more double bookings, no more “call to check.”",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
        <rect x="3" y="5" width="18" height="16" rx="3" stroke="currentColor" strokeWidth="2" />
        <path d="M3 10h18M8 3v4M16 3v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
    preview: (
      <div className="grid grid-cols-3 gap-1.5">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <span
            key={i}
            className={`h-6 rounded-md ${
              i === 4 ? "bg-lime" : i === 1 || i === 5 ? "bg-white/[0.04]" : "border border-white/15 bg-white/[0.07]"
            }`}
          />
        ))}
      </div>
    ),
  },
  {
    num: "03",
    title: "Confirm Booking",
    desc: "Pay with bKash or Nagad, send us the transaction ID, and we confirm your booking.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
        <path d="M12 2 4 6v6c0 5 3.4 8.4 8 10 4.6-1.6 8-5 8-10V6l-8-4Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        <path d="m8.5 12 2.5 2.5L15.5 9.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    preview: (
      <div className="flex flex-col items-center gap-1.5">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/15">
          <svg className="h-4 w-4 text-primary" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="m5 13 4 4L19 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        </span>
        <span className="h-1.5 w-20 rounded-full bg-white/25" />
        <span className="h-1.5 w-14 rounded-full bg-white/10" />
      </div>
    ),
  },
  {
    num: "04",
    title: "Play",
    desc: "Show up, give your booking code at the venue, and dominate the pitch. Your court is waiting.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
        <path d="M12 7.5 9 9.7l1.1 3.6h3.8L15 9.7l-3-2.2Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
    ),
    preview: (
      <div className="mx-auto grid w-fit grid-cols-5 gap-[3px] rounded-lg bg-white p-1.5">
        {[1,0,1,1,0, 0,1,0,1,1, 1,1,1,0,1, 1,0,0,1,0, 0,1,1,0,1].map((on, i) => (
          <span key={i} className={`h-1.5 w-1.5 rounded-[1px] ${on ? "bg-black" : "bg-transparent"}`} />
        ))}
      </div>
    ),
  },
];

export function Journey() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="journey" className="relative mx-auto max-w-[1280px] px-5 py-[120px] lg:px-10">
      <Reveal>
        <SectionHeading
          eyebrow="The Frictionless Flow"
          title="From group chat to kickoff in four steps"
          subtitle="The entire booking journey — compressed from an afternoon of phone calls into under a minute."
        />
      </Reveal>

      <div className="relative mt-20">
        {/* connecting line (desktop) */}
        <div className="absolute left-0 right-0 top-7 hidden h-px lg:block" aria-hidden="true">
          <motion.div
            className="h-full origin-left bg-gradient-to-r from-primary/50 via-lime/40 to-primary/50"
            initial={reduceMotion ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.4, ease: "easeOut" }}
          />
        </div>
        {/* connecting line (mobile, vertical) */}
        <div className="absolute bottom-8 left-7 top-7 w-px bg-gradient-to-b from-primary/50 via-lime/40 to-primary/50 lg:hidden" aria-hidden="true" />

        <div className="grid gap-12 lg:grid-cols-4 lg:gap-6">
          {steps.map((step, i) => (
            <Reveal key={step.num} delay={i * 0.12}>
              <div className="relative flex gap-6 lg:flex-col lg:gap-0">
                <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-primary/30 bg-surface text-primary shadow-[0_0_30px_-8px_rgba(172,244,164,0.4)]">
                  {step.icon}
                </div>
                <div className="lg:mt-8">
                  <span className="font-display text-sm font-extrabold tracking-widest text-white/25">
                    {step.num}
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-bold tracking-tight text-white">{step.title}</h3>
                  <p className="mt-3 text-[15px] leading-7 text-muted">{step.desc}</p>
                  <div className="mt-6 rounded-2xl hairline bg-white/[0.02] p-4 transition-colors duration-300 hover:bg-white/[0.04]">
                    {step.preview}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
