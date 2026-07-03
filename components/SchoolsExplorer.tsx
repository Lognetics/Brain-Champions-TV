"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Icon from "@/components/Icon";
import { Pill } from "@/components/ui";
import Modal from "@/components/Modal";
import { schools, images } from "@/lib/site";

type SortKey = "points" | "wins";
type School = (typeof schools)[number];

const statusTone: Record<string, "royal" | "gold" | "green" | "red"> = {
  "Quarter Finalist": "gold",
  "Group Stage": "royal",
  Qualified: "green",
};

export default function SchoolsExplorer() {
  const reduce = useReducedMotion();
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState<string>("All");
  const [sort, setSort] = useState<SortKey>("points");
  const [selected, setSelected] = useState<{ school: School; banner: string } | null>(null);

  const regions = useMemo(
    () => ["All", ...Array.from(new Set(schools.map((s) => s.region)))],
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return schools
      .filter((s) => {
        const matchesRegion = region === "All" || s.region === region;
        const matchesQuery =
          q === "" ||
          s.name.toLowerCase().includes(q) ||
          s.state.toLowerCase().includes(q);
        return matchesRegion && matchesQuery;
      })
      .slice()
      .sort((a, b) => (sort === "points" ? b.points - a.points : b.wins - a.wins));
  }, [query, region, sort]);

  return (
    <section className="container-bc py-20 sm:py-24">
      {/* Controls */}
      <div className="rounded-3xl border border-royal-100 bg-white p-5 shadow-card sm:p-6">
        <div className="grid gap-4 lg:grid-cols-[1.4fr_auto]">
          {/* Search */}
          <div>
            <label htmlFor="school-search" className="sr-only">
              Search schools by name or state
            </label>
            <div className="relative">
              <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-royal-900/40">
                <Icon name="search" size={20} />
              </span>
              <input
                id="school-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by school name or state…"
                className="w-full rounded-full border border-royal-100 bg-royal-50/40 py-3.5 pl-12 pr-5 text-sm text-royal-950 outline-none transition placeholder:text-royal-900/40 focus:border-royal-400 focus:bg-white"
              />
            </div>
          </div>

          {/* Sort toggle */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-royal-900/45">
              Sort by
            </span>
            <div
              role="group"
              aria-label="Sort schools"
              className="inline-flex rounded-full border border-royal-100 bg-royal-50/40 p-1"
            >
              {(["points", "wins"] as SortKey[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setSort(key)}
                  aria-pressed={sort === key}
                  className={`rounded-full px-4 py-2 text-xs font-semibold capitalize transition ${
                    sort === key
                      ? "bg-royal-900 text-white shadow-card"
                      : "text-royal-900/60 hover:text-royal-900"
                  }`}
                >
                  {key}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Region pills */}
        <div className="mt-5">
          <span className="sr-only" id="region-filter-label">
            Filter by region
          </span>
          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-labelledby="region-filter-label"
          >
            {regions.map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRegion(r)}
                aria-pressed={region === r}
                className={`rounded-full border px-4 py-2 text-xs font-semibold transition ${
                  region === r
                    ? "border-gold-400 bg-gold-sheen text-royal-950 shadow-glow"
                    : "border-royal-100 bg-white text-royal-900/65 hover:border-royal-300 hover:text-royal-900"
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Result count */}
      <p className="mt-6 text-sm font-medium text-royal-900/60" aria-live="polite">
        Showing <span className="font-bold text-royal-900">{filtered.length}</span> of{" "}
        {schools.length} schools
      </p>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="mt-8 flex flex-col items-center justify-center rounded-3xl border border-dashed border-royal-200 bg-royal-50/40 px-6 py-20 text-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-royal-700 shadow-card">
            <Icon name="search" size={28} />
          </span>
          <h3 className="mt-5 font-display text-xl font-bold text-royal-950">
            No schools found
          </h3>
          <p className="mt-2 max-w-sm text-sm text-royal-900/60">
            Try a different search term or clear the region filter to see all participating
            schools.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setRegion("All");
            }}
            className="btn-outline mt-6"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <motion.ul
          layout
          className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((school, i) => {
              const banner =
                images.liveEvent[i % images.liveEvent.length];
              return (
                <motion.li
                  key={school.name}
                  layout
                  initial={reduce ? false : { opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, scale: 0.96 }}
                  transition={{
                    duration: 0.5,
                    delay: reduce ? 0 : Math.min(i * 0.05, 0.4),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group flex h-full flex-col overflow-hidden rounded-3xl border border-royal-100 bg-white shadow-card transition hover:-translate-y-1 hover:shadow-lift"
                >
                  {/* Banner */}
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <Image
                      src={banner}
                      alt={`${school.name} on the Brain Champions stage`}
                      fill
                      sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-royal-950/85 via-royal-950/20 to-transparent" />
                    <div className="absolute left-4 top-4">
                      <Pill tone={statusTone[school.status] ?? "royal"}>
                        <Icon name="medal" size={13} />
                        {school.status}
                      </Pill>
                    </div>
                    <h3 className="absolute bottom-4 left-4 right-4 font-display text-lg font-bold leading-tight text-white">
                      {school.name}
                    </h3>
                  </div>

                  {/* Body */}
                  <div className="flex flex-1 flex-col p-6">
                    <p className="flex items-center gap-1.5 text-sm text-royal-900/60">
                      <Icon name="pin" size={16} className="shrink-0 text-gold-500" />
                      {school.region} · {school.state}
                    </p>

                    <div className="mt-5 grid grid-cols-2 gap-3">
                      <div className="rounded-2xl bg-royal-50/70 p-4 text-center">
                        <p className="h-display text-2xl text-royal-800">
                          {school.points}
                        </p>
                        <p className="mt-1 text-[0.7rem] font-semibold uppercase tracking-wider text-royal-900/50">
                          Points
                        </p>
                      </div>
                      <div className="rounded-2xl bg-gold-50 p-4 text-center">
                        <p className="h-display text-2xl text-gold-700">{school.wins}</p>
                        <p className="mt-1 text-[0.7rem] font-semibold uppercase tracking-wider text-royal-900/50">
                          Wins
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelected({ school, banner })}
                      className="btn-outline mt-5 w-full"
                      aria-label={`View profile for ${school.name}`}
                    >
                      View Profile
                      <Icon
                        name="arrow"
                        size={16}
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </button>
                  </div>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </motion.ul>
      )}

      <Modal open={selected !== null} onClose={() => setSelected(null)} label={selected?.school.name}>
        {selected && (
          <div>
            <div className="relative aspect-[2/1] w-full overflow-hidden rounded-t-[2rem]">
              <Image src={selected.banner} alt={selected.school.name} fill sizes="640px" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-royal-950/90 via-royal-950/30 to-transparent" />
              <div className="absolute bottom-5 left-6 right-6">
                <Pill tone={statusTone[selected.school.status] ?? "royal"}>
                  <Icon name="medal" size={13} />
                  {selected.school.status}
                </Pill>
                <h2 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
                  {selected.school.name}
                </h2>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-white/80">
                  <Icon name="pin" size={15} className="text-gold-300" />
                  {selected.school.region} · {selected.school.state}
                </p>
              </div>
            </div>
            <div className="p-7 sm:p-9">
              <div className="grid grid-cols-3 gap-3">
                {[
                  { v: selected.school.points, l: "Points" },
                  { v: selected.school.wins, l: "Wins" },
                  { v: 5, l: "Contestants" },
                ].map((s) => (
                  <div key={s.l} className="rounded-2xl bg-royal-50/70 p-4 text-center">
                    <p className="h-display text-2xl text-royal-800">{s.v}</p>
                    <p className="mt-1 text-[0.7rem] font-semibold uppercase tracking-wider text-royal-900/50">{s.l}</p>
                  </div>
                ))}
              </div>
              <p className="mt-6 text-sm leading-relaxed text-royal-900/70">
                {selected.school.name} represents {selected.school.state} in Season 2 of Brain Champions,
                fielding a five-student team drawn from its brightest scholars. With {selected.school.wins}{" "}
                {selected.school.wins === 1 ? "win" : "wins"} and {selected.school.points} points, the team
                currently holds <span className="font-semibold text-royal-900">{selected.school.status}</span>{" "}
                status on the road to the grand final.
              </p>
              <div className="mt-7 flex flex-wrap gap-3 border-t border-royal-100 pt-6">
                <a href="/vote" className="btn-gold">
                  <Icon name="vote" size={16} /> Vote for this School
                </a>
                <a href="/leaderboard" className="btn-outline">
                  View Leaderboard
                </a>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
