"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Badge, PrimaryButton, GhostButton, PulseDot, ArrowIcon } from "./ui";
import { PhoneFrame, AvailabilityScreen, BookingScreen } from "./mockups/Phone";

export function Hero() {
  const reduceMotion = useReducedMotion();
  const fadeUp = (delay: number) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay, ease: [0.21, 0.65, 0.32, 1] as const },
  });

  return (
    <section id="top" className="relative flex min-h-[100svh] items-center overflow-hidden bg-radial-stadium pt-[72px]">
      <div className="bg-grid-faint absolute inset-0" aria-hidden="true" />
      {/* stadium glow behind device */}
      <div
        className="absolute right-[-10%] top-[15%] h-[600px] w-[600px] rounded-full opacity-25 blur-[140px]"
        style={{ background: "radial-gradient(circle, #ccff00 0%, transparent 65%)" }}
        aria-hidden="true"
      />

      <div className="relative mx-auto grid w-full max-w-[1280px] items-center gap-16 px-5 py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:px-10">
        {/* Left — copy */}
        <div className="flex max-w-2xl flex-col items-start">
          <motion.div {...fadeUp(0)} className="mb-8 flex flex-wrap gap-2.5">
            <Badge tone="lime">
              <PulseDot /> MVP in Development
            </Badge>
            <Badge tone="sage">Built for Bangladesh</Badge>
            <Badge>Players + Venue Owners</Badge>
          </motion.div>

          <motion.h1
            {...fadeUp(0.1)}
            className="font-display text-[2.75rem] font-extrabold leading-[1.04] tracking-[-0.04em] text-white sm:text-6xl lg:text-[4.5rem]"
          >
            Book Indoor Sports Venues{" "}
            <span className="text-gradient-lime">Without Endless Phone Calls</span>
          </motion.h1>

          <motion.p {...fadeUp(0.2)} className="mt-7 max-w-xl text-lg leading-8 text-muted sm:text-xl sm:leading-9">
            The complete booking solution for high-performance venues and athletes across
            Bangladesh. Find the perfect pitch, see real-time availability, and secure
            your slot in seconds.
          </motion.p>

          <motion.div {...fadeUp(0.3)} className="mt-10 flex flex-wrap items-center gap-4">
            <PrimaryButton href="#waitlist">
              Join the Waitlist <ArrowIcon />
            </PrimaryButton>
            <GhostButton href="#features">See the Solution</GhostButton>
          </motion.div>

          <motion.div {...fadeUp(0.4)} className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-muted-dim">
            <span className="flex items-center gap-2">
              <span className="h-1 w-1 rounded-full bg-primary" /> No double bookings
            </span>
            <span className="flex items-center gap-2">
              <span className="h-1 w-1 rounded-full bg-primary" /> Bkash, Nagad &amp; Rocket payments
            </span>
            <span className="flex items-center gap-2">
              <span className="h-1 w-1 rounded-full bg-primary" /> Launching in Sylhet first
            </span>
          </motion.div>
        </div>

        {/* Right — floating devices */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 40, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, delay: 0.35, ease: [0.21, 0.65, 0.32, 1] }}
          className="relative mx-auto hidden h-[640px] w-full max-w-[480px] sm:block"
        >
          {/* Back phone — booking confirmed */}
          <div className="absolute left-0 top-16 w-[58%] rotate-[-7deg] opacity-80">
            <PhoneFrame>
              <BookingScreen />
            </PhoneFrame>
          </div>
          {/* Front phone — live availability */}
          <div className="animate-float absolute right-0 top-0 w-[64%] rotate-[4deg]">
            <div className="glow-lime-soft rounded-[3rem]">
              <PhoneFrame>
                <AvailabilityScreen />
              </PhoneFrame>
            </div>
          </div>
        </motion.div>

        {/* Mobile: single device */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4 }}
          className="mx-auto w-[78%] max-w-[300px] sm:hidden"
        >
          <div className="glow-lime-soft rounded-[3rem]">
            <PhoneFrame>
              <AvailabilityScreen />
            </PhoneFrame>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
