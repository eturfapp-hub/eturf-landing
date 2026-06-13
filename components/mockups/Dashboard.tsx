/* Owner "Command Center" dashboard rendered in a browser frame — pure CSS/JSX */

const revenueBars = [38, 52, 44, 61, 55, 72, 66, 80, 74, 88, 82, 95];
const weekDays = ["Sat", "Sun", "Mon", "Tue", "Wed", "Thu", "Fri"];
const calendarCells = [
  2, 3, 1, 3, 2, 3, 3,
  1, 2, 3, 2, 3, 3, 2,
  3, 3, 2, 1, 3, 2, 3,
]; // 0 empty → 3 full

export function DashboardMockup() {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0d0d0d] shadow-[0_60px_120px_-30px_rgba(0,0,0,0.85),0_0_0_1px_rgba(255,255,255,0.04)]">
      {/* Browser chrome */}
      <div className="flex items-center gap-2 border-b border-white/[0.06] bg-[#141414] px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <div className="ml-3 flex flex-1 items-center gap-2 rounded-lg bg-white/[0.05] px-3 py-1.5">
          <svg className="h-3 w-3 text-primary" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M12 2 4 6v6c0 5 3.4 8.4 8 10 4.6-1.6 8-5 8-10V6l-8-4Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          </svg>
          <span className="text-[10px] text-white/45">owners.pitchperfect.com.bd/dashboard</span>
        </div>
      </div>

      <div className="flex">
        {/* Sidebar */}
        <div className="hidden w-44 shrink-0 flex-col gap-1 border-r border-white/[0.06] p-4 sm:flex">
          <p className="mb-2 px-2 font-display text-[11px] font-extrabold tracking-tight text-white">
            Command Center
          </p>
          {["Overview", "Bookings", "Revenue", "Customers", "Courts", "Settings"].map((item, i) => (
            <span
              key={item}
              className={`rounded-lg px-2.5 py-1.5 text-[10px] font-medium ${
                i === 0 ? "bg-primary/10 text-primary" : "text-white/45"
              }`}
            >
              {item}
            </span>
          ))}
        </div>

        {/* Main panel */}
        <div className="flex-1 p-5">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="font-display text-sm font-bold text-white">Arena 71 Futsal — June</p>
              <p className="text-[9px] text-white/40">Live overview · updated just now</p>
            </div>
            <span className="flex items-center gap-1.5 rounded-full border border-lime/25 bg-lime/[0.07] px-2.5 py-1 text-[9px] font-bold text-lime">
              <span className="h-1 w-1 rounded-full bg-lime animate-pulse-dot" /> 3 courts live
            </span>
          </div>

          {/* Stat cards */}
          <div className="mb-4 grid grid-cols-3 gap-3">
            {[
              { label: "Revenue (MTD)", value: "৳2.4L", delta: "+18%" },
              { label: "Occupancy", value: "87%", delta: "+9%" },
              { label: "Bookings", value: "312", delta: "+24%" },
            ].map((s) => (
              <div key={s.label} className="rounded-xl border border-white/[0.07] bg-white/[0.03] p-3">
                <p className="text-[8px] uppercase tracking-wider text-white/35">{s.label}</p>
                <div className="mt-1 flex items-baseline gap-1.5">
                  <p className="font-display text-base font-extrabold text-white">{s.value}</p>
                  <span className="text-[9px] font-bold text-primary">{s.delta}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-5 gap-3">
            {/* Revenue chart */}
            <div className="col-span-3 rounded-xl border border-white/[0.07] bg-white/[0.03] p-3.5">
              <div className="mb-3 flex items-center justify-between">
                <p className="text-[10px] font-bold text-white">Weekly Revenue</p>
                <span className="text-[8px] text-white/35">Last 12 weeks</span>
              </div>
              <div className="flex h-24 items-end gap-1.5">
                {revenueBars.map((h, i) => (
                  <div
                    key={i}
                    className={`flex-1 rounded-t-sm ${i === revenueBars.length - 1 ? "bg-lime" : "bg-primary/35"}`}
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
            </div>

            {/* Occupancy ring */}
            <div className="col-span-2 flex flex-col items-center justify-center rounded-xl border border-white/[0.07] bg-white/[0.03] p-3.5">
              <div className="relative h-20 w-20">
                <svg viewBox="0 0 36 36" className="h-full w-full -rotate-90" aria-hidden="true">
                  <circle cx="18" cy="18" r="15.5" fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="4" />
                  <circle
                    cx="18" cy="18" r="15.5" fill="none" stroke="#ccff00" strokeWidth="4"
                    strokeDasharray="97.4" strokeDashoffset="12.7" strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <p className="font-display text-sm font-extrabold text-white">87%</p>
                </div>
              </div>
              <p className="mt-2 text-[9px] font-semibold text-white/55">Peak-hour occupancy</p>
            </div>
          </div>

          <div className="mt-3 grid grid-cols-5 gap-3">
            {/* Booking calendar heatmap */}
            <div className="col-span-3 rounded-xl border border-white/[0.07] bg-white/[0.03] p-3.5">
              <p className="mb-2.5 text-[10px] font-bold text-white">Booking Calendar</p>
              <div className="grid grid-cols-7 gap-1">
                {weekDays.map((d) => (
                  <p key={d} className="text-center text-[7px] font-semibold uppercase text-white/30">{d}</p>
                ))}
                {calendarCells.map((level, i) => (
                  <div
                    key={i}
                    className="h-4 rounded"
                    style={{
                      background:
                        level === 3 ? "rgba(204,255,0,0.8)" : level === 2 ? "rgba(172,244,164,0.45)" : "rgba(255,255,255,0.06)",
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Customers */}
            <div className="col-span-2 rounded-xl border border-white/[0.07] bg-white/[0.03] p-3.5">
              <p className="mb-2.5 text-[10px] font-bold text-white">Top Customers</p>
              <div className="flex flex-col gap-2">
                {[
                  { n: "Gulshan Gladiators", v: "24 bookings", c: "#acf4a4" },
                  { n: "Banani Blasters", v: "19 bookings", c: "#7dd3fc" },
                  { n: "Dhaka North FC", v: "15 bookings", c: "#fcd34d" },
                ].map((cst) => (
                  <div key={cst.n} className="flex items-center gap-2">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full text-[7px] font-extrabold text-black" style={{ background: cst.c }}>
                      {cst.n[0]}
                    </span>
                    <div className="flex-1">
                      <p className="text-[9px] font-semibold text-white">{cst.n}</p>
                      <p className="text-[7px] text-white/35">{cst.v}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
