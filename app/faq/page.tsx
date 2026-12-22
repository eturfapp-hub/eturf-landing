import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { Badge, PrimaryButton, ArrowIcon } from "@/components/ui";
import { BreadcrumbJsonLd, BASE_URL } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Answers to the questions players and venue owners actually ask about Eturf — booking, payments, commission, cancellations, and Sylhet launch coverage.",
  alternates: {
    canonical: "/faq",
  },
};

type QA = { q: string; a: string };
type Group = { label: string; items: QA[] };

// The first five items are kept verbatim identical to the FAQPage schema
// in JsonLd.tsx and the visible FAQ section on the homepage — AI engines
// treat a schema/copy mismatch as a reason to discount or ignore a citation.
const groups: Group[] = [
  {
    label: "Booking & Playing",
    items: [
      {
        q: "How do I book an indoor sports venue on Eturf?",
        a: "Browse curated, verified facilities near you with intelligent filters for sport, price, and distance. Pick your time slot from our real-time availability grid, hold your slot, pay with bKash or Nagad and send us the transaction ID, and we confirm your booking, usually within 30 minutes. Show up, give your booking code at the venue, and play.",
      },
      {
        q: "Does Eturf prevent double bookings?",
        a: "Yes. Our live availability grid shows every court and slot as it stands. A slot is held for you the moment you start a booking, so two people cannot book the same slot, and you avoid awkward turn-aways at the gate.",
      },
      {
        q: "Can I cancel or reschedule a booking?",
        a: "Yes. Cancel more than 24 hours before kick-off for a full refund. Closer than that, you are refunded only if the slot is booked again by another player, less a small cancellation fee. The rule is shown before you pay, and our support team handles refunds.",
      },
      {
        q: "What sports can I book through Eturf?",
        a: "At launch, Eturf covers the indoor sports booked most often in Bangladesh — futsal, indoor cricket nets, and badminton courts — with more sports added as venues onboard. Every listing states its sport, surface, and capacity upfront.",
      },
    ],
  },
  {
    label: "Payments & Pricing",
    items: [
      {
        q: "What payment methods does Eturf support?",
        a: "Eturf supports bKash and Nagad. You send the payment and its transaction ID, and we confirm it, usually within 30 minutes. No card details are stored. You receive automatic digital receipts for every booking.",
      },
      {
        q: "Is Eturf free to use for players?",
        a: "Yes, completely. Players never pay a subscription, booking fee, or service charge — you pay only the venue's listed price. Eturf's commission (currently 10%) is charged to venue owners, not players.",
      },
    ],
  },
  {
    label: "Launch & Coverage",
    items: [
      {
        q: "Is Eturf available in my city?",
        a: "Eturf is launching first in Sylhet, Bangladesh. Expansion to Chittagong and Dhaka is planned in later phases. Join our waitlist to be notified when we launch in your area.",
      },
      {
        q: "When is Eturf launching in Sylhet?",
        a: "Eturf is onboarding its founding cohort of Sylhet players and venues now, ahead of a citywide public launch. Exact dates go out to the waitlist first — joining it is the only way to get early access and launch-week updates.",
      },
    ],
  },
  {
    label: "For Venue Owners",
    items: [
      {
        q: "Can venue owners list their facility on Eturf?",
        a: "Yes! Venue owners can apply as a Founding Partner to get priority onboarding, zero setup costs, and a direct say in the solution. The platform provides revenue analytics, occupancy intelligence, and an automated booking calendar.",
      },
      {
        q: "How much commission does Eturf charge venue owners?",
        a: "Eturf charges a flat commission, currently 10% per booking, — no listing fees, no software fees, and no cost to join as a Founding Partner. You set your own pricing; Eturf just fills the calendar around it.",
      },
    ],
  },
];

export default function FAQPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: groups.flatMap((group) =>
      group.items.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      }))
    ),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: BASE_URL },
          { name: "FAQ", url: `${BASE_URL}/faq` },
        ]}
      />
      <Navbar />
      <main className="relative min-h-screen overflow-hidden bg-radial-stadium pt-32 pb-24">
        <div className="absolute inset-0 -z-10 bg-grid-faint" aria-hidden="true" />
        <div
          className="absolute left-1/2 top-0 -z-10 h-[400px] w-[800px] -translate-x-1/2 opacity-10 blur-[120px]"
          style={{ background: "radial-gradient(circle, #acf4a4 0%, transparent 70%)" }}
          aria-hidden="true"
        />

        <div className="mx-auto max-w-[900px] px-5 lg:px-10">
          <Reveal>
            <div className="mb-6">
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-sm font-semibold text-lime transition-all duration-300 hover:text-white group"
              >
                <svg className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M14 8H2m5 5.5L2.5 8 7 3.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Back to Home
              </Link>
            </div>

            <div className="flex flex-col items-start gap-5 border-b border-white/[0.06] pb-12">
              <Badge tone="sage">FAQ</Badge>
              <h1 className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
                Everything you&apos;re asking us
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-muted">
                For players deciding whether to wait for launch, and venue owners deciding whether
                to partner — the direct answers, no marketing fluff.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 flex flex-col gap-14">
            {groups.map((group, gi) => (
              <Reveal key={group.label} delay={gi * 0.05}>
                <div>
                  <p className="font-display text-xs font-bold uppercase tracking-[0.2em] text-primary">
                    {group.label}
                  </p>
                  <div className="mt-5 flex flex-col gap-3">
                    {group.items.map((item) => (
                      <details
                        key={item.q}
                        className="group rounded-2xl hairline bg-white/[0.02] px-6 py-5 transition-colors duration-300 open:bg-white/[0.04]"
                      >
                        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-semibold text-white marker:content-none">
                          {item.q}
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/[0.05] text-white/60 transition-transform duration-300 group-open:rotate-45">
                            <svg className="h-3.5 w-3.5" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                              <path d="M8 2v12M2 8h12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                            </svg>
                          </span>
                        </summary>
                        <p className="mt-4 text-[15px] leading-7 text-muted">{item.a}</p>
                      </details>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="mt-20 flex flex-col items-center gap-6 rounded-3xl hairline bg-white/[0.02] p-10 text-center">
              <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                Still have a question?
              </h2>
              <p className="max-w-md text-[15px] leading-7 text-muted">
                Join the waitlist and we&apos;ll reach out directly, or email us any time.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <PrimaryButton href="/#waitlist">
                  Join the Waitlist <ArrowIcon />
                </PrimaryButton>
                <a
                  href="mailto:support@eturf.app"
                  className="inline-flex items-center justify-center gap-2 rounded-full hairline-strong bg-white/[0.03] px-8 py-4 font-display text-base font-semibold text-on-surface transition-all duration-300 hover:bg-white/[0.07] hover:border-white/25"
                >
                  Email Support
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </main>
      <Footer />
    </>
  );
}
