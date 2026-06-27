"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";
import { Pill } from "@/components/ui";
import { schools, images } from "@/lib/site";

// Seed each school's vote tally from its competition points so the live board
// starts with believable, differentiated numbers.
const SEED_FACTOR = 37;

type Tally = { name: string; votes: number };

function bannerFor(index: number): string {
  return images.liveEvent[index % images.liveEvent.length];
}

export default function VotePlatform() {
  const reduce = useReducedMotion();
  const [query, setQuery] = useState("");
  const [voted, setVoted] = useState<string | null>(null);

  // Local, session-only vote tallies seeded from school points.
  const [tallies, setTallies] = useState<Record<string, number>>(() =>
    Object.fromEntries(schools.map((s) => [s.name, s.points * SEED_FACTOR]))
  );

  const totalVotes = useMemo(
    () => Object.values(tallies).reduce((sum, v) => sum + v, 0),
    [tallies]
  );

  // Ranked tallies drive both the board ordering and the leader badge.
  const ranked = useMemo<Tally[]>(
    () =>
      schools
        .map((s) => ({ name: s.name, votes: tallies[s.name] ?? 0 }))
        .sort((a, b) => b.votes - a.votes),
    [tallies]
  );

  const leaderName = ranked[0]?.name;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return schools
      .map((s, i) => ({ school: s, index: i }))
      .filter(({ school }) => {
        if (q === "") return true;
        return (
          school.name.toLowerCase().includes(q) ||
          school.state.toLowerCase().includes(q) ||
          school.region.toLowerCase().includes(q)
        );
      })
      // Mirror the live ranking inside the filtered subset.
      .sort((a, b) => (tallies[b.school.name] ?? 0) - (tallies[a.school.name] ?? 0));
  }, [query, tallies]);

  const handleVote = (name: string) => {
    if (voted) return;
    setVoted(name);
    setTallies((prev) => ({ ...prev, [name]: (prev[name] ?? 0) + 1 }));
  };

  return (
    <section className="container-bc py-20 sm:py-24">
      <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <SectionHeadingLite />
        <Reveal>
          <div className="flex flex-col items-start gap-1.5">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-royal-900/45">
              Total Votes Cast
            </span>
            <span className="h-display text-3xl text-royal-800 tabular-nums sm:text-4xl">
              {totalVotes.toLocaleString()}
            </span>
          </div>
        </Reveal>
      </div>

      {/* Fan Favorite note + search */}
      <div className="mt-8 grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        <div className="flex items-start gap-3 rounded-3xl border border-gold-200 bg-gold-50 p-5 text-royal-900/80">
          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gold-sheen text-royal-950">
            <Icon name="star" size={18} />
          </span>
          <p className="text-sm leading-relaxed">
            <span className="font-bold text-royal-950">Fan Favorite Spotlight:</span> the
            school leading when the cycle closes is featured on air. Every vote moves the bars
            below in real time.
          </p>
        </div>

        <div>
          <label htmlFor="vote-search" className="sr-only">
            Search schools by name, state or region
          </label>
          <div className="relative">
            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-royal-900/40">
              <Icon name="search" size={20} />
            </span>
            <input
              id="vote-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search schools…"
              className="w-full rounded-full border border-royal-100 bg-white py-3.5 pl-12 pr-5 text-sm text-royal-950 shadow-card outline-none placeholder:text-royal-900/40 focus:border-royal-300"
            />
          </div>
        </div>
      </div>

      {/* Confirmation banner */}
      <AnimatePresence>
        {voted && (
          <motion.div
            initial={reduce ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -8 }}
            className="mt-6 flex items-center gap-3 rounded-3xl border border-emerald-200 bg-emerald-50 p-5 text-emerald-800"
            role="status"
            aria-live="polite"
          >
            <motion.span
              initial={reduce ? false : { scale: 0.6 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 320, damping: 16 }}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-500 text-white"
            >
              <Icon name="check" size={18} />
            </motion.span>
            <p className="text-sm font-semibold">
              ✓ Vote counted! Thanks for backing{" "}
              <span className="text-emerald-900">{voted}</span>. You&apos;ve used your one vote
              for this session.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Live board */}
      <motion.div layout className="mt-8 grid gap-4">
        <AnimatePresence>
          {filtered.map(({ school, index }) => {
            const votes = tallies[school.name] ?? 0;
            const share = totalVotes > 0 ? (votes / totalVotes) * 100 : 0;
            const isLeader = school.name === leaderName;
            const isPicked = voted === school.name;

            return (
              <motion.div
                layout
                key={school.name}
                initial={reduce ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className={`card flex flex-col gap-4 overflow-hidden p-4 sm:flex-row sm:items-center sm:gap-5 sm:p-5 ${
                  isPicked ? "ring-2 ring-emerald-400" : isLeader ? "ring-2 ring-gold-300" : ""
                }`}
              >
                {/* Banner */}
                <div className="relative h-28 w-full shrink-0 overflow-hidden rounded-2xl sm:h-20 sm:w-28">
                  <Image
                    src={bannerFor(index)}
                    alt={`${school.name} on the Brain Champions stage`}
                    fill
                    sizes="(max-width:640px) 100vw, 7rem"
                    className="object-cover"
                  />
                  {isLeader && (
                    <span className="absolute left-2 top-2 flex h-8 w-8 items-center justify-center rounded-lg bg-gold-sheen text-royal-950 shadow-glow">
                      <Icon name="trophy" size={16} />
                    </span>
                  )}
                </div>

                {/* Details + bar */}
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="truncate font-display text-base font-bold text-royal-950 sm:text-lg">
                      {school.name}
                    </h3>
                    {isLeader && (
                      <Pill tone="gold">
                        <Icon name="trophy" size={12} /> Leading
                      </Pill>
                    )}
                    {isPicked && (
                      <Pill tone="green">
                        <Icon name="check" size={12} /> Your Pick
                      </Pill>
                    )}
                  </div>
                  <p className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-royal-900/55">
                    <Icon name="pin" size={13} /> {school.state} · {school.region}
                  </p>

                  {/* Results bar */}
                  <div className="mt-3">
                    <div
                      className="h-2.5 w-full overflow-hidden rounded-full bg-royal-50"
                      role="progressbar"
                      aria-valuenow={Math.round(share)}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-label={`${school.name} share of votes`}
                    >
                      <motion.div
                        className={`h-full rounded-full ${
                          isLeader ? "bg-gold-sheen" : "bg-royal-500"
                        }`}
                        initial={false}
                        animate={{ width: `${share}%` }}
                        transition={{ duration: reduce ? 0 : 0.6, ease: [0.16, 1, 0.3, 1] }}
                      />
                    </div>
                    <div className="mt-1.5 flex items-center justify-between text-xs">
                      <span className="font-semibold text-royal-800 tabular-nums">
                        {votes.toLocaleString()} votes
                      </span>
                      <span className="font-semibold text-royal-900/50 tabular-nums">
                        {share.toFixed(1)}%
                      </span>
                    </div>
                  </div>
                </div>

                {/* Vote button */}
                <div className="shrink-0">
                  {isPicked ? (
                    <motion.span
                      initial={reduce ? false : { scale: 0.7, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ type: "spring", stiffness: 300, damping: 15 }}
                      className="flex w-full items-center justify-center gap-2 rounded-full bg-emerald-500 px-6 py-3 text-sm font-bold text-white sm:w-auto"
                    >
                      <Icon name="check" size={18} /> Vote counted!
                    </motion.span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleVote(school.name)}
                      disabled={voted !== null}
                      aria-disabled={voted !== null}
                      aria-label={
                        voted !== null
                          ? `Voting closed — you already voted`
                          : `Vote for ${school.name}`
                      }
                      className={`btn-gold w-full whitespace-nowrap px-6 py-3 sm:w-auto ${
                        voted !== null ? "cursor-not-allowed opacity-40" : ""
                      }`}
                    >
                      <Icon name="vote" size={18} /> Vote
                    </button>
                  )}
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {filtered.length === 0 && (
          <div className="card flex flex-col items-center gap-2 p-10 text-center">
            <Icon name="search" size={28} className="text-royal-900/30" />
            <p className="font-semibold text-royal-950">No schools match “{query}”.</p>
            <p className="text-sm text-royal-900/55">Try a different name, state or region.</p>
          </div>
        )}
      </motion.div>
    </section>
  );
}

// Local heading so the client bundle doesn't depend on Reveal ordering quirks
// while still matching the site's section-heading rhythm.
function SectionHeadingLite() {
  return (
    <Reveal>
      <div className="max-w-2xl">
        <span className="eyebrow">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-gold-400" />
          Live Voting Board
        </span>
        <h2 className="h-display mt-4 text-3xl sm:text-4xl lg:text-[2.75rem] text-royal-950">
          Cast Your <span className="text-gradient-gold">Vote</span>
        </h2>
        <p className="mt-4 text-base leading-relaxed text-royal-900/65 sm:text-lg">
          One vote per session. Pick your school and watch the live results shift instantly.
        </p>
      </div>
    </Reveal>
  );
}
