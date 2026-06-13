import type { ReactNode } from "react";

export function Badge({ children, tone = "ghost" }: { children: ReactNode; tone?: "ghost" | "sage" | "lime" }) {
  const tones = {
    ghost: "hairline-strong text-on-surface/80 bg-white/[0.03]",
    sage: "bg-primary/10 text-primary border border-primary/25",
    lime: "bg-lime/10 text-lime border border-lime/25",
  };
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium uppercase tracking-[0.08em] ${tones[tone]}`}
    >
      {children}
    </span>
  );
}

export function PulseDot({ className = "bg-lime" }: { className?: string }) {
  return <span className={`h-1.5 w-1.5 rounded-full animate-pulse-dot ${className}`} />;
}

export function PrimaryButton({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      className="inline-flex items-center justify-center gap-2 rounded-full bg-lime px-8 py-4 font-display text-base font-bold text-on-lime transition-all duration-300 glow-lime hover:brightness-110 hover:scale-[1.02] active:scale-[0.99]"
    >
      {children}
    </a>
  );
}

export function GhostButton({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      className="inline-flex items-center justify-center gap-2 rounded-full hairline-strong bg-white/[0.03] px-8 py-4 font-display text-base font-semibold text-on-surface transition-all duration-300 hover:bg-white/[0.07] hover:border-white/25"
    >
      {children}
    </a>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
}: {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: string;
  align?: "center" | "left";
}) {
  const alignClass = align === "center" ? "items-center text-center mx-auto" : "items-start text-left";
  return (
    <div className={`flex max-w-3xl flex-col gap-5 ${alignClass}`}>
      {eyebrow && (
        <span className="font-display text-sm font-bold uppercase tracking-[0.2em] text-primary">{eyebrow}</span>
      )}
      <h2 className="font-display text-4xl font-extrabold tracking-[-0.03em] text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
        {title}
      </h2>
      {subtitle && <p className="text-lg leading-8 text-muted">{subtitle}</p>}
    </div>
  );
}

export function ArrowIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M2 8h11M9 3.5 13.5 8 9 12.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
