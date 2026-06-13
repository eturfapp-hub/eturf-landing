import { Reveal } from "./Reveal";
import { PrimaryButton, GhostButton, ArrowIcon } from "./ui";

export function CTABand({
  title,
  subtitle,
  primaryLabel = "Join the Waitlist",
  primaryHref = "#waitlist",
  secondaryLabel,
  secondaryHref,
}: {
  title: string;
  subtitle: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}) {
  return (
    <section className="mx-auto max-w-[1280px] px-5 py-[60px] lg:px-10">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2rem] hairline bg-container-low px-8 py-14 text-center sm:px-14 lg:py-16">
          <div
            className="absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2"
            style={{ background: "linear-gradient(90deg, transparent, rgba(204,255,0,0.5), transparent)" }}
            aria-hidden="true"
          />
          <div
            className="absolute left-1/2 top-[-120px] h-[240px] w-[480px] -translate-x-1/2 rounded-full opacity-15 blur-[80px]"
            style={{ background: "#ccff00" }}
            aria-hidden="true"
          />
          <h2 className="relative font-display text-3xl font-extrabold tracking-[-0.03em] text-white sm:text-4xl">
            {title}
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-lg leading-8 text-muted">{subtitle}</p>
          <div className="relative mt-9 flex flex-wrap items-center justify-center gap-4">
            <PrimaryButton href={primaryHref}>
              {primaryLabel} <ArrowIcon />
            </PrimaryButton>
            {secondaryLabel && secondaryHref && <GhostButton href={secondaryHref}>{secondaryLabel}</GhostButton>}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
