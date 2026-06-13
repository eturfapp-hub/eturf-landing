import { Reveal } from "./Reveal";
import { Badge } from "./ui";

const pillars = [
  {
    label: "Mission",
    title: "Remove the barrier to entry",
    desc: "Make booking a court as easy as ordering food — for every player, in every neighborhood, at every skill level.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
        <circle cx="12" cy="12" r="4.5" stroke="currentColor" strokeWidth="2" />
        <circle cx="12" cy="12" r="1" fill="currentColor" />
      </svg>
    ),
  },
  {
    label: "Vision",
    title: "A digital key to the city's playgrounds",
    desc: "A connected network of every indoor venue in Bangladesh — discoverable, bookable, and accountable to its players.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
        <path d="M14 7a4 4 0 1 1-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="m13.5 10.5 7-7M17 4h3.5V7.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M21 12a9 9 0 1 1-9-9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: "Impact",
    title: "Grow the game itself",
    desc: "When venues fill empty slots and players find courts faster, more matches happen. More matches mean more athletes, more facilities, more sport.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
        <path d="M4 20V10M10 20V4M16 20v-9M21 20H3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
];

export function Vision() {
  return (
    <section id="vision" className="relative overflow-hidden border-t border-white/[0.05]">
      <div
        className="absolute left-1/2 top-0 h-[400px] w-[800px] -translate-x-1/2 opacity-10 blur-[120px]"
        style={{ background: "radial-gradient(circle, #acf4a4 0%, transparent 70%)" }}
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-[1280px] px-5 py-[120px] lg:px-10">
        <Reveal>
          <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
            <Badge tone="sage">Founder&apos;s Vision</Badge>
            <h2 className="mt-6 font-display text-4xl font-extrabold tracking-[-0.03em] text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
              Why we are building PitchPerfect BD
            </h2>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <figure className="mx-auto mt-16 max-w-4xl">
            <blockquote className="text-center font-display text-2xl font-semibold leading-[1.45] tracking-[-0.01em] text-on-surface sm:text-3xl sm:leading-[1.4]">
              <span className="text-primary">“</span>
              Indoor sports are growing fast across Bangladesh — but booking a venue still means
              phone calls, Facebook pages, and messaging apps. We&apos;re building PitchPerfect BD
              because sports shouldn&apos;t have a barrier to entry. In a rapidly urbanizing
              landscape, every athlete deserves a digital key to the city&apos;s playgrounds.
              <span className="text-primary">”</span>
            </blockquote>
            <figcaption className="mt-8 flex items-center justify-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-lime font-display text-sm font-extrabold text-black">
                PP
              </span>
              <span className="text-left">
                <span className="block text-sm font-semibold text-white">The Founding Team</span>
                <span className="block text-xs text-muted-dim">PitchPerfect BD · Dhaka</span>
              </span>
            </figcaption>
          </figure>
        </Reveal>

        <div className="mt-20 grid gap-6 lg:grid-cols-3">
          {pillars.map((pillar, i) => (
            <Reveal key={pillar.label} delay={i * 0.1}>
              <div className="group h-full rounded-[1.5rem] hairline bg-white/[0.02] p-8 transition-all duration-300 hover:bg-white/[0.04] hover:border-white/[0.12]">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  {pillar.icon}
                </div>
                <p className="mt-6 font-display text-xs font-bold uppercase tracking-[0.2em] text-primary">
                  {pillar.label}
                </p>
                <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-white">{pillar.title}</h3>
                <p className="mt-3 text-[15px] leading-7 text-muted">{pillar.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
