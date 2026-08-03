import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "404 — Page Not Found",
  description: "The page you are looking for does not exist or has been moved. Return to Eturf home to explore indoor sports venue bookings across Bangladesh.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <>
      <Navbar />

      <main className="relative flex min-h-[calc(100vh-72px)] flex-col justify-center overflow-hidden pt-24 pb-16 bg-radial-stadium bg-grid-faint">
        {/* Ambient background glows */}
        <div
          className="pointer-events-none absolute left-1/2 top-1/3 -translate-x-1/2 -translate-y-1/2 h-[350px] w-[350px] rounded-full bg-lime/10 blur-[120px]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute right-10 top-1/4 h-[250px] w-[250px] rounded-full bg-primary/10 blur-[100px]"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-[1280px] w-full px-5 lg:px-10">
          <div className="mx-auto max-w-2xl text-center">
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 rounded-full border border-lime/30 bg-lime/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-lime mb-6">
              <span className="h-2 w-2 rounded-full bg-lime animate-pulse-dot" />
              OFFSIDE — 404 ERROR
            </div>

            {/* Giant 404 Banner */}
            <h1 className="font-display text-8xl sm:text-9xl font-extrabold tracking-tight text-gradient-lime drop-shadow-2xl">
              404
            </h1>

            {/* Main Headline */}
            <h2 className="mt-4 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Out of Bounds!
            </h2>

            {/* Subtext */}
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-muted max-w-lg mx-auto">
              Looks like this ball went straight out of play. The page you are looking for doesn't exist, was renamed, or has moved to another pitch.
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-lime px-8 py-3.5 font-display text-base font-bold text-on-lime transition-all hover:brightness-110 glow-lime"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
                </svg>
                Back to Home
              </Link>
              <Link
                href="/#waitlist"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full glass hairline-strong px-8 py-3.5 font-display text-base font-semibold text-white hover:bg-white/[0.08] transition-colors"
              >
                Join Waitlist
              </Link>
            </div>

            {/* Quick Link Navigation Box */}
            <div className="mt-14 pt-10 border-t border-white/[0.08]">
              <p className="text-xs font-semibold uppercase tracking-widest text-white/40 mb-6">
                Popular Destinations
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-left">
                {[
                  { title: "How It Works", desc: "Player guide & booking", href: "/#journey" },
                  { title: "For Owners", desc: "Venue dashboard", href: "/#owners" },
                  { title: "FAQ", desc: "Common questions", href: "/faq" },
                  { title: "Roadmap", desc: "Upcoming features", href: "/#roadmap" },
                ].map((item) => (
                  <Link
                    key={item.title}
                    href={item.href}
                    className="glass hairline rounded-2xl p-4 transition-all hover:border-lime/40 hover:bg-white/[0.05] group"
                  >
                    <p className="font-display text-sm font-bold text-white group-hover:text-lime transition-colors">
                      {item.title}
                    </p>
                    <p className="text-xs text-muted mt-1 leading-snug">
                      {item.desc}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
