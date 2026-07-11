import { Reveal } from "./Reveal";
import { Badge, GhostButton, PrimaryButton, ArrowIcon } from "./ui";
import { DashboardMockup } from "./mockups/Dashboard";

const ownerBenefits = [
  {
    title: "Revenue analytics",
    desc: "Track earnings per court, per hour, per week — and see exactly where your money comes from.",
  },
  {
    title: "Occupancy intelligence",
    desc: "Spot dead hours and fill them with dynamic off-peak pricing before they cost you.",
  },
  {
    title: "A calendar that runs itself",
    desc: "Every booking, cancellation, and payment lands in one live calendar. No more paper registers.",
  },
  {
    title: "Know your customers",
    desc: "See your most loyal squads, reward repeat bookings, and turn one-time visitors into regulars.",
  },
];

export function Owners() {
  return (
    <section id="owners" className="relative overflow-hidden border-t border-white/[0.05] bg-surface-dim/40">
      <div
        className="absolute right-[-15%] top-[20%] h-[500px] w-[500px] rounded-full opacity-10 blur-[130px]"
        style={{ background: "#ccff00" }}
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-[1280px] px-5 py-[120px] lg:px-10">
        <Reveal>
          <div className="flex max-w-3xl flex-col items-start gap-6">
            <Badge tone="lime">For Venue Owners</Badge>
            <h2 className="font-display text-4xl font-extrabold tracking-[-0.03em] text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
              Turn empty slots into revenue
            </h2>
            <p className="text-lg leading-8 text-muted">
              The Command Center is a business growth platform, not just a booking tool. Manage
              bookings, track revenue analytics, and optimize your facility&apos;s occupancy in
              real time — from any device. Founding Partners pay a flat 15% commission per
              booking — no listing fees, no setup costs.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="relative mt-16">
            <div className="glow-lime-soft rounded-2xl">
              <DashboardMockup />
            </div>
          </div>
        </Reveal>

        <div className="mt-16 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {ownerBenefits.map((benefit, i) => (
            <Reveal key={benefit.title} delay={i * 0.08}>
              <div className="border-t border-white/[0.08] pt-6">
                <h3 className="font-display text-lg font-bold tracking-tight text-white">{benefit.title}</h3>
                <p className="mt-3 text-[15px] leading-7 text-muted">{benefit.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-16 flex flex-wrap items-center gap-4">
            <PrimaryButton href="#waitlist">
              Apply as a Founding Partner <ArrowIcon />
            </PrimaryButton>
            <GhostButton href="#roadmap">See What&apos;s Coming</GhostButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
