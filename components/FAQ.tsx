import Link from "next/link";
import { Reveal } from "./Reveal";
import { Badge, ArrowIcon } from "./ui";

// Keep this copy in verbatim sync with the FAQPage schema in JsonLd.tsx —
// AI engines discount schema claims that the visible page doesn't back up.
const faqs = [
  {
    q: "How do I book an indoor sports venue on Eturf?",
    a: "Browse curated, verified facilities near you with intelligent filters for sport, price, and distance. Pick your time slot from our real-time availability grid, hold your slot, pay with bKash or Nagad and send us the transaction ID, and we confirm your booking, usually within 30 minutes. Show up, give your booking code at the venue, and play.",
  },
  {
    q: "What payment methods does Eturf support?",
    a: "Eturf supports bKash and Nagad. You send the payment and its transaction ID, and we confirm it, usually within 30 minutes. No card details are stored. You receive automatic digital receipts for every booking.",
  },
  {
    q: "Is Eturf available in my city?",
    a: "Eturf is launching first in Sylhet, Bangladesh. Expansion to Chittagong and Dhaka is planned in later phases. Join our waitlist to be notified when we launch in your area.",
  },
  {
    q: "Can venue owners list their facility on Eturf?",
    a: "Yes! Venue owners can apply as a Founding Partner to get priority onboarding, zero setup costs, and a direct say in the solution. The platform provides revenue analytics, occupancy intelligence, and an automated booking calendar.",
  },
  {
    q: "Does Eturf prevent double bookings?",
    a: "Yes. Our live availability grid shows every court and slot as it stands. A slot is held for you the moment you start a booking, so two people cannot book the same slot, and you avoid awkward turn-aways at the gate.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="relative border-t border-white/[0.05]">
      <div className="mx-auto max-w-[1280px] px-5 py-[120px] lg:px-10">
        <Reveal>
          <div className="mx-auto flex max-w-3xl flex-col items-center gap-5 text-center">
            <Badge tone="sage">FAQ</Badge>
            <h2 className="font-display text-4xl font-extrabold tracking-[-0.03em] text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
              Questions, answered directly
            </h2>
            <p className="text-lg leading-8 text-muted">
              The essentials — booking, payments, coverage, and what it means to list a venue.
            </p>
          </div>
        </Reveal>

        <div className="mx-auto mt-16 flex max-w-3xl flex-col gap-3">
          {faqs.map((item, i) => (
            <Reveal key={item.q} delay={i * 0.06}>
              <details className="group rounded-2xl hairline bg-white/[0.02] px-6 py-5 transition-colors duration-300 open:bg-white/[0.04]">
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
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mx-auto mt-10 flex max-w-3xl justify-center">
            <Link
              href="/faq"
              className="inline-flex items-center gap-2 font-display text-sm font-semibold text-lime transition-colors hover:text-white"
            >
              See the full FAQ <ArrowIcon />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
