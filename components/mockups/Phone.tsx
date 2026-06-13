import type { ReactNode } from "react";

/* iPhone-style frame. Width is controlled by the parent; aspect stays fixed. */
export function PhoneFrame({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`relative aspect-[9/19] w-full overflow-hidden rounded-[3rem] border-[10px] border-[#1d1d1d] bg-surface shadow-[0_50px_100px_-20px_rgba(0,0,0,0.8),0_0_0_1px_rgba(255,255,255,0.08)] ${className}`}
    >
      {/* Dynamic island */}
      <div className="absolute left-1/2 top-2.5 z-20 h-6 w-24 -translate-x-1/2 rounded-full bg-black" />
      <div className="absolute inset-0 flex flex-col bg-[#0c0c0c]">{children}</div>
    </div>
  );
}

function StatusBar() {
  return (
    <div className="flex items-center justify-between px-7 pb-2 pt-4 text-[10px] font-semibold text-white/80">
      <span>9:41</span>
      <span className="flex items-center gap-1">
        <svg className="h-2.5 w-3.5" viewBox="0 0 14 10" fill="currentColor" aria-hidden="true">
          <rect x="0" y="6" width="2.5" height="4" rx="0.5" />
          <rect x="3.8" y="4" width="2.5" height="6" rx="0.5" />
          <rect x="7.6" y="2" width="2.5" height="8" rx="0.5" />
          <rect x="11.4" y="0" width="2.5" height="10" rx="0.5" opacity="0.4" />
        </svg>
        <svg className="h-2.5 w-5" viewBox="0 0 20 10" fill="none" aria-hidden="true">
          <rect x="0.5" y="0.5" width="16" height="9" rx="2.5" stroke="currentColor" opacity="0.5" />
          <rect x="2" y="2" width="11" height="6" rx="1.5" fill="currentColor" />
          <rect x="18" y="3" width="2" height="4" rx="1" fill="currentColor" opacity="0.5" />
        </svg>
      </span>
    </div>
  );
}

function AppHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="flex items-center justify-between px-5 pb-3 pt-1">
      <div>
        {subtitle && <p className="text-[9px] uppercase tracking-wider text-white/40">{subtitle}</p>}
        <p className="font-display text-[15px] font-bold text-white">{title}</p>
      </div>
      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/[0.06] text-[11px] font-bold text-primary">
        RT
      </div>
    </div>
  );
}

/* CSS-gradient "venue photo" — moody turf under stadium light */
function VenuePhoto({ hue = "120" }: { hue?: string }) {
  return (
    <div
      className="relative h-full w-full"
      style={{
        background: `radial-gradient(ellipse 90% 70% at 50% 0%, hsla(${hue}, 45%, 38%, 0.85), hsla(${hue}, 40%, 14%, 1) 70%)`,
      }}
    >
      <div className="absolute inset-x-4 top-1/2 h-px bg-white/25" />
      <div className="absolute left-1/2 top-1/2 h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/25" />
      <div className="absolute inset-x-4 inset-y-2 rounded border border-white/15" />
    </div>
  );
}

function VenueCard({
  name,
  area,
  price,
  rating,
  hue,
  live,
}: {
  name: string;
  area: string;
  price: string;
  rating: string;
  hue: string;
  live?: boolean;
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.03]">
      <div className="relative h-20">
        <VenuePhoto hue={hue} />
        {live && (
          <span className="absolute left-2 top-2 flex items-center gap-1 rounded-full bg-black/60 px-2 py-0.5 text-[8px] font-bold uppercase tracking-wide text-lime backdrop-blur-sm">
            <span className="h-1 w-1 rounded-full bg-lime animate-pulse-dot" /> Slots open
          </span>
        )}
        <span className="absolute right-2 top-2 rounded-full bg-black/60 px-2 py-0.5 text-[8px] font-semibold text-white backdrop-blur-sm">
          ★ {rating}
        </span>
      </div>
      <div className="flex items-center justify-between px-3 py-2.5">
        <div>
          <p className="text-[11px] font-bold text-white">{name}</p>
          <p className="text-[9px] text-white/40">{area}</p>
        </div>
        <p className="text-[10px] font-bold text-primary">{price}</p>
      </div>
    </div>
  );
}

/* ---------- Screen: Venue Discovery ---------- */
export function DiscoveryScreen() {
  return (
    <>
      <StatusBar />
      <AppHeader title="Find Your Pitch" subtitle="Dhaka · Tonight" />
      <div className="mx-5 mb-3 flex items-center gap-2 rounded-xl bg-white/[0.06] px-3 py-2.5">
        <svg className="h-3.5 w-3.5 text-white/40" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.5" />
          <path d="m11 11 3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        <span className="text-[11px] text-white/40">Futsal near Gulshan…</span>
      </div>
      <div className="mb-3 flex gap-1.5 overflow-hidden px-5">
        {["Futsal", "Cricket", "Badminton", "Basketball"].map((sport, i) => (
          <span
            key={sport}
            className={`whitespace-nowrap rounded-full px-3 py-1 text-[9px] font-semibold ${
              i === 0 ? "bg-lime text-black" : "bg-white/[0.06] text-white/60"
            }`}
          >
            {sport}
          </span>
        ))}
      </div>
      <div className="flex flex-col gap-2.5 px-5">
        <VenueCard name="Arena 71 Futsal" area="Gulshan 1 · 1.2 km" price="৳1,500/hr" rating="4.9" hue="120" live />
        <VenueCard name="Kings Turf" area="Banani · 2.4 km" price="৳1,200/hr" rating="4.7" hue="150" />
        <VenueCard name="Victory Indoor" area="Mohakhali · 3.1 km" price="৳1,000/hr" rating="4.8" hue="100" live />
      </div>
    </>
  );
}

/* ---------- Screen: Real-time Availability ---------- */
export function AvailabilityScreen() {
  const slots = [
    { t: "6:00 PM", s: "booked" },
    { t: "7:00 PM", s: "open" },
    { t: "8:00 PM", s: "open" },
    { t: "9:00 PM", s: "selected" },
    { t: "10:00 PM", s: "open" },
    { t: "11:00 PM", s: "booked" },
  ];
  return (
    <>
      <StatusBar />
      <AppHeader title="Arena 71 Futsal" subtitle="Live availability" />
      <div className="mb-3 flex gap-1.5 px-5">
        {["Thu 12", "Fri 13", "Sat 14", "Sun 15"].map((d, i) => (
          <div
            key={d}
            className={`flex-1 rounded-xl py-2 text-center text-[9px] font-bold ${
              i === 1 ? "bg-primary text-on-primary" : "bg-white/[0.05] text-white/50"
            }`}
          >
            {d}
          </div>
        ))}
      </div>
      <div className="mx-5 mb-3 flex items-center gap-2 rounded-xl border border-lime/20 bg-lime/[0.07] px-3 py-2">
        <span className="h-1.5 w-1.5 rounded-full bg-lime animate-pulse-dot" />
        <p className="text-[9px] font-semibold text-lime">Synced live · updated 4 seconds ago</p>
      </div>
      <div className="grid grid-cols-2 gap-2 px-5">
        {slots.map((slot) => (
          <div
            key={slot.t}
            className={`rounded-xl px-3 py-2.5 text-center ${
              slot.s === "selected"
                ? "bg-lime text-black"
                : slot.s === "open"
                  ? "border border-white/10 bg-white/[0.04] text-white"
                  : "bg-white/[0.02] text-white/25 line-through"
            }`}
          >
            <p className="text-[10px] font-bold">{slot.t}</p>
            <p className={`text-[8px] ${slot.s === "selected" ? "text-black/60 font-semibold" : ""}`}>
              {slot.s === "booked" ? "Booked" : slot.s === "selected" ? "Selected" : "৳1,500"}
            </p>
          </div>
        ))}
      </div>
      <div className="mt-auto px-5 pb-6">
        <div className="rounded-full bg-lime py-3 text-center text-[11px] font-extrabold text-black">
          Continue · 9:00 PM
        </div>
      </div>
    </>
  );
}

/* ---------- Screen: Booking confirmed ---------- */
export function BookingScreen() {
  return (
    <>
      <StatusBar />
      <div className="flex flex-1 flex-col items-center px-6 pt-6">
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/15">
          <svg className="h-7 w-7 text-primary" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="m5 13 4 4L19 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <p className="font-display text-[17px] font-extrabold text-white">You&apos;re Booked!</p>
        <p className="mt-1 text-[10px] text-white/40">Confirmation sent to your squad</p>
        <div className="mt-5 w-full rounded-2xl border border-white/[0.08] bg-white/[0.04] p-4">
          <div className="flex items-center justify-between border-b border-white/[0.06] pb-3">
            <div>
              <p className="text-[12px] font-bold text-white">Arena 71 Futsal</p>
              <p className="text-[9px] text-white/40">Gulshan 1, Dhaka</p>
            </div>
            <span className="rounded-full bg-primary/15 px-2 py-1 text-[8px] font-bold uppercase text-primary">
              Confirmed
            </span>
          </div>
          <div className="grid grid-cols-2 gap-3 pt-3">
            {[
              ["Date", "Fri, 13 Jun"],
              ["Time", "9:00 – 10:00 PM"],
              ["Court", "Turf A · 5v5"],
              ["Total", "৳1,500"],
            ].map(([k, v]) => (
              <div key={k}>
                <p className="text-[8px] uppercase tracking-wider text-white/35">{k}</p>
                <p className="text-[11px] font-semibold text-white">{v}</p>
              </div>
            ))}
          </div>
        </div>
        {/* digital pass QR */}
        <div className="mt-4 grid grid-cols-7 gap-[3px] rounded-xl bg-white p-2.5">
          {[1,0,1,1,0,1,1, 0,1,0,1,1,0,1, 1,1,1,0,1,1,0, 1,0,0,1,0,1,1, 0,1,1,0,1,0,1, 1,1,0,1,1,1,0, 1,0,1,0,1,0,1].map((on, i) => (
            <span key={i} className={`h-[5px] w-[5px] rounded-[1px] ${on ? "bg-black" : "bg-transparent"}`} />
          ))}
        </div>
        <p className="mt-2 text-[8px] uppercase tracking-widest text-white/35">Scan at venue gate</p>
      </div>
    </>
  );
}

/* ---------- Screen: Secure payment ---------- */
export function PaymentScreen() {
  return (
    <>
      <StatusBar />
      <AppHeader title="Secure Checkout" subtitle="Step 3 of 3" />
      <div className="mx-5 rounded-2xl border border-white/[0.08] bg-white/[0.04] p-4">
        <p className="text-[9px] uppercase tracking-wider text-white/35">Total due</p>
        <p className="font-display text-2xl font-extrabold text-white">৳1,500</p>
        <p className="mt-0.5 text-[9px] text-white/40">Arena 71 · Fri 9:00 PM · 1 hour</p>
      </div>
      <p className="mt-4 px-5 text-[9px] font-bold uppercase tracking-wider text-white/40">Pay with</p>
      <div className="mt-2 flex flex-col gap-2 px-5">
        {[
          { name: "bKash", tag: "Instant", active: true, color: "#e2136e" },
          { name: "Nagad", tag: "Instant", color: "#f6921e" },
          { name: "Card · Visa / Mastercard", tag: "Secure", color: "#3b82f6" },
        ].map((m) => (
          <div
            key={m.name}
            className={`flex items-center gap-3 rounded-xl px-3 py-3 ${
              m.active ? "border border-lime/40 bg-lime/[0.06]" : "border border-white/[0.07] bg-white/[0.03]"
            }`}
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-lg text-[10px] font-extrabold text-white" style={{ background: m.color }}>
              {m.name[0]}
            </span>
            <p className="flex-1 text-[11px] font-semibold text-white">{m.name}</p>
            <span className="rounded-full bg-white/[0.06] px-2 py-0.5 text-[8px] font-semibold text-white/50">{m.tag}</span>
          </div>
        ))}
      </div>
      <div className="mt-4 flex items-center gap-2 px-6">
        <svg className="h-3 w-3 text-primary" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 2 4 6v6c0 5 3.4 8.4 8 10 4.6-1.6 8-5 8-10V6l-8-4Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        </svg>
        <p className="text-[8px] text-white/40">256-bit encrypted · No card details stored</p>
      </div>
      <div className="mt-auto px-5 pb-6">
        <div className="rounded-full bg-lime py-3 text-center text-[11px] font-extrabold text-black">
          Pay ৳1,500 Securely
        </div>
      </div>
    </>
  );
}

/* ---------- Screen: Team management ---------- */
export function TeamScreen() {
  const members = [
    { n: "Rifat T.", r: "Captain", s: "in", c: "#acf4a4" },
    { n: "Sajid K.", r: "Striker", s: "in", c: "#7dd3fc" },
    { n: "Adnan H.", r: "Keeper", s: "in", c: "#fda4af" },
    { n: "Niloy R.", r: "Midfield", s: "pending", c: "#fcd34d" },
    { n: "Tahmid A.", r: "Defense", s: "in", c: "#c4b5fd" },
  ];
  return (
    <>
      <StatusBar />
      <AppHeader title="Gulshan Gladiators" subtitle="Your squad" />
      <div className="mx-5 mb-3 rounded-2xl border border-white/[0.08] bg-white/[0.04] p-3.5">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[9px] uppercase tracking-wider text-white/35">Next match</p>
            <p className="text-[12px] font-bold text-white">Fri 9:00 PM · Arena 71</p>
          </div>
          <span className="rounded-full bg-lime/10 border border-lime/25 px-2 py-1 text-[9px] font-bold text-lime">4/5 in</span>
        </div>
        <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
          <div className="h-full w-4/5 rounded-full bg-lime" />
        </div>
        <p className="mt-1.5 text-[8px] text-white/35">Split: ৳300 each · auto-collected on confirm</p>
      </div>
      <div className="flex flex-col gap-2 px-5">
        {members.map((m) => (
          <div key={m.n} className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.03] px-3 py-2.5">
            <span
              className="flex h-7 w-7 items-center justify-center rounded-full text-[9px] font-extrabold text-black"
              style={{ background: m.c }}
            >
              {m.n.split(" ").map((p) => p[0]).join("")}
            </span>
            <div className="flex-1">
              <p className="text-[11px] font-semibold text-white">{m.n}</p>
              <p className="text-[8px] text-white/40">{m.r}</p>
            </div>
            <span
              className={`rounded-full px-2 py-0.5 text-[8px] font-bold ${
                m.s === "in" ? "bg-primary/15 text-primary" : "bg-amber-400/10 text-amber-300"
              }`}
            >
              {m.s === "in" ? "Paid ✓" : "Pending"}
            </span>
          </div>
        ))}
      </div>
    </>
  );
}
