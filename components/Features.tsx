import type { ReactNode } from "react";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./ui";
import {
  PhoneFrame,
  DiscoveryScreen,
  AvailabilityScreen,
  BookingScreen,
  PaymentScreen,
  TeamScreen,
} from "./mockups/Phone";

type Feature = {
  id: string;
  eyebrow: string;
  title: string;
  desc: string;
  points: string[];
  screen: ReactNode;
  glowSide: "left" | "right";
};

const features: Feature[] = [
  {
    id: "discovery",
    eyebrow: "Venue Discovery",
    title: "Every verified pitch in the city, in your pocket",
    desc: "Stop scrolling Facebook pages and asking around. Browse high-resolution previews of curated facilities — with turf quality, lighting conditions, and atmosphere verified by our team before they go live.",
    points: [
      "Intelligent filters for sport, area, price, and time",
      "High-resolution facility previews, verified by us",
      "Honest feedback from squads who actually played there",
    ],
    screen: <DiscoveryScreen />,
    glowSide: "right",
  },
  {
    id: "availability",
    eyebrow: "Real-Time Availability",
    title: "The end of “call to check”",
    desc: "Our live availability grid shows every court and slot as it stands. What you see is what you can book, and a slot is held for you while you book — no awkward turn-aways at the gate.",
    points: [
      "Live slot grid synced across all players and owners",
      "Held for you the moment you start a booking",
      "Peak-hour and off-peak pricing shown upfront",
    ],
    screen: <AvailabilityScreen />,
    glowSide: "left",
  },
  {
    id: "booking",
    eyebrow: "Quick Booking",
    title: "Slot held at once, confirmed fast",
    desc: "Pick your slot and we hold it for you right away. Your whole squad gets the confirmation as soon as your payment is checked, and your booking code is ready to show at the venue — no calls, no back-and-forth.",
    points: [
      "Squad notified as soon as your booking is confirmed",
      "Booking code to show at the venue",
      "Free cancellation more than 24 hours before kick-off",
    ],
    screen: <BookingScreen />,
    glowSide: "right",
  },
  {
    id: "payments",
    eyebrow: "Simple Payments",
    title: "Pay the way Bangladesh pays",
    desc: "Pay with bKash or Nagad and send us the transaction ID. We check it, confirm your booking, and send a receipt. Refunds follow our cancellation policy, which is stated before you pay.",
    points: [
      "bKash and Nagad, with your transaction ID",
      "No card details stored",
      "Automatic digital receipts for every booking",
    ],
    screen: <PaymentScreen />,
    glowSide: "left",
  },
  {
    id: "team",
    eyebrow: "Team Management",
    title: "Your squad, organized for once",
    desc: "Build your team, see who's in for the next match, and split the cost automatically. No more chasing five people for ৳300 each in three different group chats.",
    points: [
      "Squad rosters with match RSVPs",
      "Automatic cost splitting between players",
      "Match history and upcoming fixtures in one place",
    ],
    screen: <TeamScreen />,
    glowSide: "right",
  },
];

function FeatureRow({ feature, index }: { feature: Feature; index: number }) {
  const reversed = index % 2 === 1;

  return (
    <div
      className={`grid items-center gap-14 lg:grid-cols-2 lg:gap-24 ${
        reversed ? "lg:[&>*:first-child]:order-2" : ""
      }`}
    >
      {/* Copy */}
      <Reveal>
        <div className="max-w-xl">
          <span className="font-display text-sm font-bold uppercase tracking-[0.2em] text-primary">
            {feature.eyebrow}
          </span>
          <h3 className="mt-4 font-display text-3xl font-extrabold leading-[1.12] tracking-[-0.03em] text-white sm:text-4xl lg:text-[2.75rem]">
            {feature.title}
          </h3>
          <p className="mt-6 text-lg leading-8 text-muted">{feature.desc}</p>
          <ul className="mt-8 flex flex-col gap-4">
            {feature.points.map((point) => (
              <li key={point} className="flex items-start gap-3 text-[15px] leading-7 text-on-surface/85">
                <span className="mt-1.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-primary/15">
                  <svg className="h-2.5 w-2.5 text-primary" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="m5 13 4 4L19 7" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                  </svg>
                </span>
                {point}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      {/* Device */}
      <Reveal delay={0.15}>
        <div className="relative mx-auto w-[72%] max-w-[340px] lg:w-[80%]">
          <div
            className={`absolute top-1/4 h-[60%] w-[120%] rounded-full opacity-20 blur-[100px] ${
              feature.glowSide === "right" ? "-right-1/4" : "-left-1/4"
            }`}
            style={{ background: "radial-gradient(circle, #acf4a4 0%, transparent 70%)" }}
            aria-hidden="true"
          />
          <div className="relative transition-transform duration-500 hover:-translate-y-2">
            <PhoneFrame>{feature.screen}</PhoneFrame>
          </div>
        </div>
      </Reveal>
    </div>
  );
}

export function Features() {
  return (
    <section id="features" className="relative border-t border-white/[0.05] bg-surface-dim/40">
      <div className="mx-auto max-w-[1280px] px-5 py-[120px] lg:px-10">
        <Reveal>
          <SectionHeading
            eyebrow="The Solution"
            title="Built like the best apps you already use"
            subtitle="Every screen designed for one thing: getting you from “who's free tonight?” to a confirmed pitch — fast."
          />
        </Reveal>

        <div className="mt-28 flex flex-col gap-[140px]">
          {features.map((feature, i) => (
            <FeatureRow key={feature.id} feature={feature} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
