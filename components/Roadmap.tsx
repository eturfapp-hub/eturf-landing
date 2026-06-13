"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./ui";

const phases = [
  {
    phase: "Phase 1",
    title: "MVP Development",
    desc: "Core booking engine and venue onboarding in the Dhaka hub.",
    status: "active" as const,
    tag: "In progress",
  },
  {
    phase: "Phase 2",
    title: "Launch",
    desc: "Public launch in Dhaka with founding venues and priority squads from the waitlist.",
    status: "next" as const,
    tag: "Up next",
  },
  {
    phase: "Phase 3",
    title: "Online Payments",
    desc: "Full bKash, Nagad, and card checkout with automatic receipts and refunds.",
    status: "planned" as const,
  },
  {
    phase: "Phase 4",
    title: "Team Management",
    desc: "Squad rosters, match RSVPs, and automatic cost splitting between players.",
    status: "planned" as const,
  },
  {
    phase: "Phase 5",
    title: "Tournament Hosting",
    desc: "Venues and communities run brackets, fixtures, and leagues on the platform.",
    status: "planned" as const,
  },
  {
    phase: "Phase 6",
    title: "Community Features",
    desc: "Player profiles, open matches, and expansion to Chittagong and Sylhet.",
    status: "planned" as const,
  },
];

function MilestoneDot({ status }: { status: "active" | "next" | "planned" }) {
  if (status === "active") {
    return (
      <span className="relative z-10 flex h-5 w-5 items-center justify-center">
        <span className="absolute h-5 w-5 rounded-full bg-lime/25 animate-pulse-dot" />
        <span className="relative h-3 w-3 rounded-full bg-lime shadow-[0_0_12px_rgba(204,255,0,0.8)]" />
      </span>
    );
  }
  return (
    <span className="relative z-10 flex h-5 w-5 items-center justify-center">
      <span
        className={`h-3 w-3 rounded-full ${
          status === "next" ? "border-2 border-lime bg-surface" : "border-2 border-white/25 bg-surface"
        }`}
      />
    </span>
  );
}

export function Roadmap() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="roadmap" className="relative border-t border-white/[0.05]">
      <div className="mx-auto max-w-[1280px] px-5 py-[120px] lg:px-10">
        <Reveal>
          <SectionHeading
            eyebrow="The Road Ahead"
            title="Where we're going"
            subtitle="A transparent look at what we're building, in the order we're building it. Waitlist members shape every phase."
          />
        </Reveal>

        {/* Desktop: horizontal timeline */}
        <div className="relative mt-24 hidden lg:block">
          <div className="absolute left-0 right-0 top-[9px] h-px bg-white/[0.08]" aria-hidden="true">
            <motion.div
              className="h-full origin-left bg-gradient-to-r from-lime via-lime/60 to-transparent"
              style={{ width: "25%" }}
              initial={reduceMotion ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.2, ease: "easeOut" }}
            />
          </div>
          <div className="grid grid-cols-6 gap-5">
            {phases.map((p, i) => (
              <Reveal key={p.phase} delay={i * 0.1}>
                <div className="flex flex-col">
                  <MilestoneDot status={p.status} />
                  <p className="mt-6 font-display text-xs font-bold uppercase tracking-[0.18em] text-white/35">
                    {p.phase}
                  </p>
                  <h3 className="mt-2 font-display text-lg font-bold leading-snug tracking-tight text-white">
                    {p.title}
                  </h3>
                  {p.tag && (
                    <span
                      className={`mt-2 w-fit rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide ${
                        p.status === "active" ? "bg-lime/10 text-lime border border-lime/25" : "bg-white/[0.05] text-white/50 border border-white/10"
                      }`}
                    >
                      {p.tag}
                    </span>
                  )}
                  <p className="mt-3 text-sm leading-6 text-muted">{p.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Mobile: vertical timeline */}
        <div className="relative mt-16 lg:hidden">
          <div className="absolute bottom-2 left-[9px] top-2 w-px bg-white/[0.08]" aria-hidden="true">
            <div className="h-1/4 w-full bg-gradient-to-b from-lime to-lime/40" />
          </div>
          <div className="flex flex-col gap-12">
            {phases.map((p, i) => (
              <Reveal key={p.phase} delay={i * 0.06}>
                <div className="flex gap-6">
                  <MilestoneDot status={p.status} />
                  <div className="-mt-1 flex-1">
                    <div className="flex flex-wrap items-center gap-3">
                      <p className="font-display text-xs font-bold uppercase tracking-[0.18em] text-white/35">
                        {p.phase}
                      </p>
                      {p.tag && (
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide ${
                            p.status === "active" ? "bg-lime/10 text-lime border border-lime/25" : "bg-white/[0.05] text-white/50 border border-white/10"
                          }`}
                        >
                          {p.tag}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-1.5 font-display text-xl font-bold tracking-tight text-white">{p.title}</h3>
                    <p className="mt-2 text-[15px] leading-7 text-muted">{p.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
