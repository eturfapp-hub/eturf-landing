"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export interface LegalSection {
  id: string;
  label: string;
  content: React.ReactNode;
}

interface LegalLayoutProps {
  title: string;
  effectiveDate: string;
  lastUpdated: string;
  sections: LegalSection[];
}

export function LegalLayout({ title, effectiveDate, lastUpdated, sections }: LegalLayoutProps) {
  const [activeId, setActiveId] = useState<string>(sections[0]?.id || "");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        // Find visible sections in the viewport
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visibleSections.length > 0) {
          setActiveId(visibleSections[0].target.id);
        }
      },
      {
        rootMargin: "-10% 0px -70% 0px", // Trigger when section is in the top/middle focus area
        threshold: 0,
      }
    );

    sections.forEach((section) => {
      const el = document.getElementById(section.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [sections]);

  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  return (
    <main className="relative min-h-screen bg-radial-stadium overflow-hidden pt-32 pb-24 print:bg-white print:pt-6 print:pb-6 print:text-black">
      {/* Background Grid Pattern (Hidden during print) */}
      <div className="absolute inset-0 bg-grid-faint -z-10 print:hidden" />
      
      {/* Decorative subtle glows (Hidden during print) */}
      <div className="absolute -top-40 right-0 h-[500px] w-[500px] rounded-full bg-lime/5 blur-[120px] -z-10 print:hidden" />
      <div className="absolute top-[40%] -left-40 h-[600px] w-[600px] rounded-full bg-primary/5 blur-[150px] -z-10 print:hidden" />

      <div className="mx-auto max-w-[1280px] px-5 lg:px-10">
        {/* Breadcrumb Navigation (Hidden during print) */}
        <div className="mb-10 print:hidden">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-lime transition-all duration-300 hover:text-white group"
          >
            <svg 
              className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" 
              viewBox="0 0 16 16" 
              fill="none" 
              aria-hidden="true"
            >
              <path d="M14 8H2m5 5.5L2.5 8 7 3.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Back to Home
          </Link>
        </div>

        {/* Header */}
        <header className="mb-12 border-b border-white/[0.06] pb-10 print:border-black/10 print:pb-6">
          <h1 className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl print:text-black print:text-4xl">
            {title.split(" ").slice(0, -1).join(" ")}{" "}
            <span className="text-gradient-lime print:text-black print:bg-none print:font-bold">
              {title.split(" ").slice(-1)[0]}
            </span>
          </h1>
          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/35 font-medium print:text-black/60 print:mt-2">
            <p>Effective Date: {effectiveDate}</p>
            <span className="hidden sm:inline text-white/10 print:text-black/20">•</span>
            <p>Last Updated: {lastUpdated}</p>
          </div>
        </header>

        {/* Layout Grid */}
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Sticky Sidebar Table of Contents (Hidden during print) */}
          <aside className="lg:col-span-4 print:hidden">
            <div className="sticky top-28 space-y-8 rounded-3xl glass p-6 md:p-8">
              <div>
                <p className="font-display text-xs font-bold uppercase tracking-[0.15em] text-white/40 mb-5">
                  Table of Contents
                </p>
                <nav className="flex flex-col gap-1">
                  {sections.map((section) => {
                    const isActive = activeId === section.id;
                    return (
                      <a
                        key={section.id}
                        href={`#${section.id}`}
                        className={`group relative flex items-center py-2.5 pl-4 rounded-xl text-[14px] font-medium transition-all duration-200 ${
                          isActive
                            ? "text-white bg-white/[0.03]"
                            : "text-muted hover:text-white hover:bg-white/[0.01]"
                        }`}
                      >
                        {/* Active vertical bar indicator */}
                        <span
                          className={`absolute left-0 top-1/2 -translate-y-1/2 h-5 w-1 rounded-r-md transition-all duration-300 ${
                            isActive ? "bg-lime opacity-100 scale-y-100" : "bg-transparent opacity-0 scale-y-50 group-hover:bg-white/20 group-hover:opacity-100"
                          }`}
                        />
                        {section.label}
                      </a>
                    );
                  })}
                </nav>
              </div>

              {/* Sidebar Action Band */}
              <div className="border-t border-white/[0.06] pt-6 flex flex-col gap-3">
                <button
                  onClick={handlePrint}
                  className="flex items-center justify-center gap-2.5 w-full rounded-2xl hairline-strong bg-white/[0.03] py-3.5 font-display text-sm font-semibold text-white transition-all duration-300 hover:bg-white/[0.07] hover:border-white/25 active:scale-[0.98]"
                >
                  <svg className="h-4.5 w-4.5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2m-2-9v10H8V9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  Print Document
                </button>
                <a
                  href="mailto:support@eturf.app"
                  className="flex items-center justify-center gap-2.5 w-full rounded-2xl border border-lime/20 bg-lime/[0.04] py-3.5 font-display text-sm font-bold text-lime transition-all duration-300 hover:bg-lime hover:text-on-lime active:scale-[0.98]"
                >
                  <svg className="h-4.5 w-4.5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    <polyline points="22,6 12,13 2,6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  Contact Support
                </a>
              </div>
            </div>
          </aside>

          {/* Main Legal Content */}
          <div className="lg:col-span-8 print:col-span-12">
            <div className="glass rounded-3xl p-8 md:p-12 space-y-1 print:glass-none print:p-0 print:border-none print:bg-transparent">
              {sections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-28 border-b border-white/[0.06] py-12 first:pt-0 last:border-b-0 last:pb-0 print:scroll-mt-0 print:py-6 print:border-black/10"
                >
                  {section.content}
                </section>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
