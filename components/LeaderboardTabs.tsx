"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import Icon, { IconName } from "@/components/Icon";
import { Pill } from "@/components/ui";
import Reveal from "@/components/Reveal";
import { schools, champions, images } from "@/lib/site";

type Tab = "schools" | "individuals";

const statusTone: Record<string, "royal" | "gold" | "green" | "red"> = {
  "Quarter Finalist": "gold",
  "Group Stage": "royal",
  Qualified: "green",
};

const medalIcon: IconName[] = ["trophy", "medal", "medal"];
const podiumOrder = [1, 0, 2]; // visual order: #2, #1, #3

export default function LeaderboardTabs() {
  const reduce = useReducedMotion();
  const [tab, setTab] = useState<Tab>("schools");

  const rankedSchools = useMemo(
    () => [...schools].sort((a, b) => b.points - a.points),
    []
  );
  const topSchools = rankedSchools.slice(0, 3);

  const rankedChampions = useMemo(
    () => [...champions].sort((a, b) => b.points - a.points),
    []
  );
  const maxChampPoints = rankedChampions[0]?.points ?? 1;

  return (
    <section className="container-bc py-20 sm:py-24">
      {/* Tab switcher */}
      <Reveal>
        <div
          role="tablist"
          aria-label="Leaderboard categories"
          className="mx-auto flex w-full max-w-xs items-center gap-1 rounded-full border border-royal-100 bg-royal-50/60 p-1.5"
        >
          {(
            [
              { id: "schools", label: "Schools", icon: "school" as IconName },
              { id: "individuals", label: "Individuals", icon: "users" as IconName },
            ] as const
          ).map((t) => {
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setTab(t.id)}
                className={`relative flex flex-1 items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition ${
                  active ? "text-white" : "text-royal-900/60 hover:text-royal-900"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="lb-tab"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-royal-900 shadow-card"
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  <Icon name={t.icon} size={16} />
                  {t.label}
                </span>
              </button>
            );
          })}
        </div>
      </Reveal>

      {/* ---------------- SCHOOLS ---------------- */}
      {tab === "schools" && (
        <div className="mt-14">
          {/* Podium */}
          <div className="grid grid-cols-1 items-end gap-4 sm:grid-cols-3 sm:gap-6">
            {podiumOrder.map((idx, i) => {
              const s = topSchools[idx];
              if (!s) return null;
              const rank = idx + 1;
              const isFirst = rank === 1;
              const heights = ["sm:pt-12", "sm:pt-4", "sm:pt-16"]; // #2,#1,#3 order
              return (
                <Reveal key={s.name} delay={i * 0.1} className={heights[i]}>
                  <div
                    className={`relative overflow-hidden rounded-3xl border p-6 text-center shadow-card transition hover:-translate-y-1 ${
                      isFirst
                        ? "border-gold-300 bg-gold-sheen text-royal-950 shadow-glow sm:p-8"
                        : "border-royal-100 bg-white text-royal-950"
                    }`}
                  >
                    {isFirst && (
                      <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-white/30 blur-2xl" />
                    )}
                    <div className="relative z-10">
                      <span
                        className={`mx-auto flex h-14 w-14 items-center justify-center rounded-2xl ${
                          isFirst
                            ? "bg-royal-950/10 text-royal-950"
                            : rank === 2
                            ? "bg-royal-50 text-royal-700"
                            : "bg-gold-50 text-gold-700"
                        }`}
                      >
                        <Icon name={medalIcon[rank - 1]} size={28} />
                      </span>
                      <p
                        className={`mt-4 font-display text-3xl font-extrabold ${
                          isFirst ? "text-royal-950" : "text-royal-800"
                        }`}
                      >
                        #{rank}
                      </p>
                      <h3 className="mt-2 font-display text-base font-bold leading-snug sm:text-lg">
                        {s.name}
                      </h3>
                      <p
                        className={`mt-1 text-xs font-medium ${
                          isFirst ? "text-royal-950/65" : "text-royal-900/55"
                        }`}
                      >
                        {s.state}
                      </p>
                      <p className="mt-4">
                        <span className="h-display text-3xl sm:text-4xl">{s.points}</span>{" "}
                        <span
                          className={`text-xs font-semibold uppercase tracking-wider ${
                            isFirst ? "text-royal-950/65" : "text-royal-900/50"
                          }`}
                        >
                          pts
                        </span>
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          {/* Full ranked list */}
          <div className="mt-14">
            <h3 className="mb-5 flex items-center gap-2 font-display text-lg font-bold text-royal-950">
              <Icon name="trophy" size={20} className="text-gold-500" />
              Full School Rankings
            </h3>

            {/* Header row (desktop) */}
            <div className="hidden grid-cols-[2.5rem_1fr_8rem_4rem_5rem_7rem] items-center gap-4 px-5 pb-2 text-xs font-semibold uppercase tracking-wider text-royal-900/45 lg:grid">
              <span>#</span>
              <span>School</span>
              <span>State</span>
              <span className="text-center">Wins</span>
              <span className="text-right">Points</span>
              <span className="text-right">Status</span>
            </div>

            <ul className="space-y-2.5">
              {rankedSchools.map((s, i) => {
                const rank = i + 1;
                const top3 = rank <= 3;
                return (
                  <motion.li
                    key={s.name}
                    initial={reduce ? false : { opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.5, delay: Math.min(i * 0.04, 0.4) }}
                    className={`grid grid-cols-[2rem_1fr] items-center gap-x-4 gap-y-2 rounded-2xl border p-4 transition hover:-translate-y-0.5 hover:shadow-card sm:px-5 lg:grid-cols-[2.5rem_1fr_8rem_4rem_5rem_7rem] ${
                      top3
                        ? "border-gold-200 bg-gold-50/60"
                        : "border-royal-100 bg-white"
                    }`}
                  >
                    <span
                      className={`flex h-8 w-8 items-center justify-center rounded-full font-display text-sm font-extrabold ${
                        top3
                          ? "bg-gold-sheen text-royal-950"
                          : "bg-royal-50 text-royal-700"
                      }`}
                    >
                      {rank}
                    </span>

                    <div className="min-w-0">
                      <p className="truncate font-semibold text-royal-950">{s.name}</p>
                      <p className="text-xs text-royal-900/55 lg:hidden">
                        {s.state} · {s.wins} wins · {s.points} pts
                      </p>
                    </div>

                    <span className="hidden text-sm text-royal-900/65 lg:block">
                      {s.state}
                    </span>
                    <span className="hidden text-center font-display text-base font-bold text-royal-800 lg:block">
                      {s.wins}
                    </span>
                    <span className="hidden text-right font-display text-lg font-extrabold text-royal-900 lg:block">
                      {s.points}
                    </span>

                    <div className="col-span-2 flex justify-start lg:col-span-1 lg:justify-end">
                      <Pill tone={statusTone[s.status] ?? "royal"}>{s.status}</Pill>
                    </div>
                  </motion.li>
                );
              })}
            </ul>
          </div>
        </div>
      )}

      {/* ---------------- INDIVIDUALS ---------------- */}
      {tab === "individuals" && (
        <div className="mt-14">
          <h3 className="mb-5 flex items-center gap-2 font-display text-lg font-bold text-royal-950">
            <Icon name="star" size={20} className="text-gold-500" />
            Top Individual Champions
          </h3>

          <ul className="space-y-3">
            {rankedChampions.map((c, i) => {
              const rank = i + 1;
              const isFirst = rank === 1;
              const portrait = images.people[i % images.people.length];
              const pct = Math.max(8, Math.round((c.points / maxChampPoints) * 100));
              return (
                <motion.li
                  key={c.name}
                  initial={reduce ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: Math.min(i * 0.06, 0.4) }}
                  className={`flex items-center gap-4 rounded-3xl border p-4 transition hover:-translate-y-0.5 hover:shadow-card sm:gap-5 sm:p-5 ${
                    isFirst
                      ? "border-gold-300 bg-gold-sheen text-royal-950 shadow-glow"
                      : "border-royal-100 bg-white"
                  }`}
                >
                  {/* Rank */}
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-display text-sm font-extrabold ${
                      isFirst
                        ? "bg-royal-950 text-gold-300"
                        : rank <= 3
                        ? "bg-gold-sheen text-royal-950"
                        : "bg-royal-50 text-royal-700"
                    }`}
                  >
                    {isFirst ? <Icon name="trophy" size={18} /> : rank}
                  </span>

                  {/* Portrait */}
                  <div
                    className={`relative h-14 w-14 shrink-0 overflow-hidden rounded-2xl border-2 sm:h-16 sm:w-16 ${
                      isFirst ? "border-royal-950/20" : "border-royal-100"
                    }`}
                  >
                    <Image
                      src={portrait}
                      alt={c.name}
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </div>

                  {/* Name + meta + progress */}
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                      <p
                        className={`truncate font-display text-base font-bold sm:text-lg ${
                          isFirst ? "text-royal-950" : "text-royal-950"
                        }`}
                      >
                        {c.name}
                      </p>
                      {isFirst && <Icon name="star" size={16} className="text-gold-600" />}
                    </div>
                    <p
                      className={`truncate text-xs sm:text-sm ${
                        isFirst ? "text-royal-950/65" : "text-royal-900/55"
                      }`}
                    >
                      {c.school}
                    </p>
                    <div className="mt-2 hidden sm:flex">
                      <Pill tone={isFirst ? "royal" : "gold"}>{c.badge}</Pill>
                    </div>
                    {/* Progress bar */}
                    <div
                      className={`mt-2.5 h-2 w-full overflow-hidden rounded-full ${
                        isFirst ? "bg-royal-950/15" : "bg-royal-50"
                      }`}
                    >
                      <motion.div
                        initial={reduce ? false : { width: 0 }}
                        whileInView={{ width: `${pct}%` }}
                        viewport={{ once: true, margin: "-60px" }}
                        transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                        className={`h-full rounded-full ${
                          isFirst ? "bg-royal-950" : "bg-gold-sheen"
                        }`}
                      />
                    </div>
                  </div>

                  {/* Points */}
                  <div className="shrink-0 text-right">
                    <p
                      className={`h-display text-2xl sm:text-3xl ${
                        isFirst ? "text-royal-950" : "text-royal-900"
                      }`}
                    >
                      {c.points}
                    </p>
                    <p
                      className={`text-[0.65rem] font-semibold uppercase tracking-wider ${
                        isFirst ? "text-royal-950/60" : "text-royal-900/45"
                      }`}
                    >
                      pts
                    </p>
                  </div>
                </motion.li>
              );
            })}
          </ul>
        </div>
      )}
    </section>
  );
}
