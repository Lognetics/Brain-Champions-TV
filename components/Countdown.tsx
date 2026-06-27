"use client";

import { useEffect, useState } from "react";

// Counts down to the next Saturday 19:00 (broadcast slot), recurring weekly.
function nextBroadcast(): Date {
  const now = new Date();
  const d = new Date(now);
  const day = d.getDay(); // 0 Sun .. 6 Sat
  let add = (6 - day + 7) % 7;
  d.setHours(19, 0, 0, 0);
  if (add === 0 && d.getTime() <= now.getTime()) add = 7;
  d.setDate(d.getDate() + add);
  return d;
}

const pad = (n: number) => String(n).padStart(2, "0");

export default function Countdown({ light = false }: { light?: boolean }) {
  const [target] = useState(nextBroadcast);
  const [t, setT] = useState({ d: 0, h: 0, m: 0, s: 0 });

  useEffect(() => {
    const tick = () => {
      const diff = Math.max(0, target.getTime() - Date.now());
      const s = Math.floor(diff / 1000);
      setT({
        d: Math.floor(s / 86400),
        h: Math.floor((s % 86400) / 3600),
        m: Math.floor((s % 3600) / 60),
        s: s % 60,
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [target]);

  const items = [
    { v: t.d, l: "Days" },
    { v: t.h, l: "Hours" },
    { v: t.m, l: "Mins" },
    { v: t.s, l: "Secs" },
  ];

  return (
    <div className="flex items-center gap-2.5 sm:gap-3.5" suppressHydrationWarning>
      {items.map((it, i) => (
        <div key={it.l} className="flex items-center gap-2.5 sm:gap-3.5">
          <div className="text-center">
            <div
              className={`flex h-14 w-14 items-center justify-center rounded-2xl font-display text-2xl font-extrabold tabular-nums sm:h-16 sm:w-16 sm:text-3xl ${
                light
                  ? "bg-white text-royal-900 shadow-card"
                  : "border border-white/15 bg-white/10 text-white backdrop-blur"
              }`}
            >
              {pad(it.v)}
            </div>
            <div
              className={`mt-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] ${
                light ? "text-royal-700" : "text-gold-200/80"
              }`}
            >
              {it.l}
            </div>
          </div>
          {i < items.length - 1 && (
            <span className={`-mt-5 text-2xl font-bold ${light ? "text-royal-300" : "text-gold-300/60"}`}>:</span>
          )}
        </div>
      ))}
    </div>
  );
}
