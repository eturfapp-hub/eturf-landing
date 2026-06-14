"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const links = [
  { href: "/#journey", label: "How It Works" },
  { href: "/#features", label: "Product" },
  { href: "/#vision", label: "Our Story" },
  { href: "/#owners", label: "For Owners" },
  { href: "/#roadmap", label: "Roadmap" },
];

function Logo() {
  return (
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
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "glass" : "border-b border-transparent"
      }`}
    >
      <nav aria-label="Main navigation" className="mx-auto flex h-[72px] max-w-[1280px] items-center justify-between px-5 lg:px-10">
        <Logo />

        <div className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-white/65 transition-colors hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden lg:block">
          <Link
            href="/#waitlist"
            className="inline-flex items-center rounded-full bg-lime px-6 py-2.5 font-display text-sm font-bold text-on-lime transition-all hover:brightness-110 glow-lime"
          >
            Join Waitlist
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-xl hairline-strong text-white lg:hidden"
        >
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            {open ? (
              <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </nav>

      {open && (
        <div className="glass border-t border-white/[0.06] px-5 pb-6 pt-2 lg:hidden">
          <div className="flex flex-col gap-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-3 text-base font-medium text-white/75 hover:bg-white/[0.05] hover:text-white"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/#waitlist"
              onClick={() => setOpen(false)}
              className="mt-3 rounded-full bg-lime px-6 py-3.5 text-center font-display text-base font-bold text-on-lime"
            >
              Join Waitlist
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
