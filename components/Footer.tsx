import Link from "next/link";

const columns = [
  {
    title: "Platform",
    links: [
      { label: "How It Works", href: "/#journey" },
      { label: "Product", href: "/#features" },
      { label: "For Owners", href: "/#owners" },
      { label: "Roadmap", href: "/#roadmap" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Our Story", href: "/#vision" },
      { label: "Join Waitlist", href: "/#waitlist" },
      { label: "Contact", href: "mailto:support@eturf.app" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-white/[0.06]">
      <div className="mx-auto max-w-[1280px] px-5 pb-10 pt-20 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-[1.4fr_1fr_1fr_1fr]" role="navigation" aria-label="Footer navigation">
          <div>
            <Link href="/#top" className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-lime">
                <svg className="h-5 w-5 text-black" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
                  <path d="M12 3v18M3.5 9.5h17M3.5 14.5h17" stroke="currentColor" strokeWidth="1.5" opacity="0.6" />
                </svg>
              </span>
              <span className="font-display text-lg font-extrabold tracking-tight text-white">
                E<span className="text-lime">turf</span>
              </span>
            </Link>
            <p className="mt-5 max-w-xs text-[15px] leading-7 text-muted">
              Digitizing the athletic pulse of Bangladesh. One booking at a time.
            </p>
            <span className="mt-6 inline-flex items-center gap-2 rounded-full border border-lime/25 bg-lime/[0.07] px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-lime">
              <span className="h-1.5 w-1.5 rounded-full bg-lime animate-pulse-dot" /> MVP in Development
            </span>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <p className="font-display text-sm font-bold uppercase tracking-[0.15em] text-white/40">{col.title}</p>
              <ul className="mt-5 flex flex-col gap-3.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    {link.href.startsWith("/") ? (
                      <Link href={link.href} className="text-[15px] text-muted transition-colors hover:text-white">
                        {link.label}
                      </Link>
                    ) : (
                      <a href={link.href} className="text-[15px] text-muted transition-colors hover:text-white">
                        {link.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] pt-8 sm:flex-row">
          <p className="text-sm text-white/35">
            © {new Date().getFullYear()} Eturf. Built for the modern athlete.
          </p>
          <address className="text-sm text-white/35 not-italic">Sylhet, Bangladesh 🇧🇩</address>
        </div>
      </div>
    </footer>
  );
}
