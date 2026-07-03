"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import Icon, { IconName } from "@/components/Icon";
import Reveal from "@/components/Reveal";
import { Pill, SectionHeading } from "@/components/ui";
import { episodes, images } from "@/lib/site";

type Episode = (typeof episodes)[number];

type Category = "All" | "Latest" | "Replays" | "Highlights" | "Behind the Scenes";

const categories: { key: Category; icon: IconName }[] = [
  { key: "All", icon: "play" },
  { key: "Latest", icon: "bolt" },
  { key: "Replays", icon: "clock" },
  { key: "Highlights", icon: "spark" },
  { key: "Behind the Scenes", icon: "users" },
];

// Deterministic pseudo viewer counts (avoid hydration mismatch).
const viewerFor = (ep: Episode) => 1200 + ep.img * 137 + ep.title.length * 53;

function pillToneForTag(tag: string): "gold" | "royal" | "green" {
  if (tag === "Latest") return "gold";
  if (tag === "Replay") return "royal";
  return "green";
}

function categoryFilter(cat: Category, ep: Episode): boolean {
  switch (cat) {
    case "Latest":
      return ep.tag === "Latest";
    case "Replays":
      return ep.tag === "Replay";
    case "Highlights":
      // Subset flourish, show the shorter, punchier episodes.
      return parseInt(ep.duration, 10) <= 42;
    case "Behind the Scenes":
      // No dedicated tag, show a representative subset, never crash.
      return ep.img % 2 === 0;
    case "All":
    default:
      return true;
  }
}

export default function WatchExplorer() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category>("All");
  const [playing, setPlaying] = useState(false);

  const featured = episodes[0];
  const featuredImg = images.liveEvent[featured.img];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return episodes.filter((ep) => {
      const matchesQuery =
        q.length === 0 ||
        ep.title.toLowerCase().includes(q) ||
        ep.teams.toLowerCase().includes(q);
      return matchesQuery && categoryFilter(category, ep);
    });
  }, [query, category]);

  // Continue-watching rail uses a stable slice of the archive.
  const continueWatching = episodes.slice(1, 5);

  return (
    <>
      {/* ---------- Featured live player ---------- */}
      <section className="relative overflow-hidden bg-royal-fade py-16 text-white sm:py-20">
        <div className="absolute inset-0 bg-royal-grid bg-[size:46px_46px] opacity-25" />
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gold-400/20 blur-3xl" />
        <div className="container-bc relative z-10">
          <Reveal>
            <div className="group relative aspect-video w-full overflow-hidden rounded-3xl border border-white/10 shadow-lift">
              <Image
                src={featuredImg}
                alt={`${featured.title}, live stream`}
                fill
                priority
                sizes="(max-width:1024px) 100vw, 1024px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-royal-950 via-royal-950/45 to-royal-950/20" />

              {/* Live badge */}
              <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full bg-red-600/90 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-white backdrop-blur">
                <span className="live-dot" />
                Live
              </div>

              {/* Viewer count */}
              <div className="absolute right-5 top-5 flex items-center gap-2 rounded-full bg-royal-950/55 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur">
                <Icon name="users" size={14} className="text-gold-300" />
                {viewerFor(featured).toLocaleString()} watching
              </div>

              {/* Centered play button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <button
                  type="button"
                  onClick={() => setPlaying((p) => !p)}
                  aria-label={playing ? "Stop the live stream" : `Play ${featured.title} live`}
                  aria-pressed={playing}
                  className="flex h-20 w-20 items-center justify-center rounded-full bg-gold-sheen text-royal-950 shadow-glow transition hover:scale-105 active:scale-95 sm:h-24 sm:w-24"
                >
                  <Icon name={playing ? "close" : "play"} size={36} />
                </button>
              </div>

              {/* Title / teams */}
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-widest text-gold-300">
                  {featured.no} · Live Now
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-bold sm:text-3xl">
                  {featured.title}
                </h3>
                <p className="mt-1 text-sm text-white/70 sm:text-base">{featured.teams}</p>
              </div>

              {/* Playing shimmer overlay */}
              <AnimatePresence>
                {playing && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-royal-950/80 backdrop-blur-sm"
                  >
                    <div className="relative h-1.5 w-48 overflow-hidden rounded-full bg-white/15">
                      <motion.div
                        className="absolute inset-y-0 w-1/3 rounded-full bg-gold-sheen"
                        animate={{ x: ["-130%", "330%"] }}
                        transition={{ repeat: Infinity, duration: 1.4, ease: "easeInOut" }}
                      />
                    </div>
                    <p className="text-sm font-semibold text-white">Live stream starting…</p>
                    <button
                      type="button"
                      onClick={() => setPlaying(false)}
                      className="btn-ghost px-5 py-2 text-sm"
                      aria-label="Cancel live stream"
                    >
                      Cancel
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- Browse / search / grid ---------- */}
      <section className="container-bc py-20 sm:py-24">
        <SectionHeading
          eyebrow="The Archive"
          title="Browse Every"
          highlight="Episode"
          subtitle="Search the full Brain Champions library and filter by what you're in the mood for."
        />

        {/* Search + tabs */}
        <Reveal delay={0.05}>
          <div className="mt-10 flex flex-col gap-5">
            <div className="relative max-w-xl">
              <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-royal-900/40">
                <Icon name="search" size={18} />
              </span>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search episodes, schools or matchups…"
                aria-label="Search episodes"
                className="w-full rounded-full border border-royal-100 bg-white py-3.5 pl-11 pr-5 text-sm text-royal-950 shadow-card outline-none placeholder:text-royal-900/40 focus:border-royal-300"
              />
            </div>

            <div
              role="tablist"
              aria-label="Episode categories"
              className="no-scrollbar -mx-4 flex gap-2.5 overflow-x-auto px-4 pb-1"
            >
              {categories.map(({ key, icon }) => {
                const active = category === key;
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCategory(key)}
                    className={`flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition ${
                      active
                        ? "border-transparent bg-royal-900 text-white shadow-card"
                        : "border-royal-100 bg-white text-royal-700 hover:border-royal-300"
                    }`}
                  >
                    <Icon name={icon} size={16} className={active ? "text-gold-300" : "text-royal-400"} />
                    {key}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Continue watching rail */}
        <div className="mt-14">
          <div className="flex items-center justify-between gap-4">
            <h3 className="font-display text-xl font-bold text-royal-950">Continue Watching</h3>
            <span className="text-xs font-semibold uppercase tracking-wider text-royal-900/45">
              Pick up where you left off
            </span>
          </div>
          <div className="no-scrollbar -mx-4 mt-5 flex gap-4 overflow-x-auto px-4 pb-2">
            {continueWatching.map((ep) => {
              const progress = 30 + (ep.img % 5) * 12;
              return (
                <button
                  key={ep.no}
                  type="button"
                  aria-label={`Resume ${ep.title}`}
                  className="group relative w-64 shrink-0 overflow-hidden rounded-2xl border border-royal-100 bg-white text-left shadow-card transition hover:-translate-y-1 hover:shadow-lift"
                >
                  <div className="relative aspect-video overflow-hidden">
                    <Image
                      src={images.liveEvent[ep.img]}
                      alt={ep.title}
                      fill
                      sizes="256px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-royal-950/70 to-transparent" />
                    <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-gold-sheen text-royal-950 opacity-0 transition group-hover:opacity-100">
                      <Icon name="play" size={16} />
                    </span>
                    <span className="absolute bottom-3 left-3 text-xs font-semibold text-white">
                      {ep.no}
                    </span>
                  </div>
                  <div className="p-3.5">
                    <p className="line-clamp-1 font-display text-sm font-bold text-royal-950">{ep.title}</p>
                    <p className="mt-0.5 line-clamp-1 text-xs text-royal-900/55">{ep.teams}</p>
                    <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-royal-100">
                      <div className="h-full rounded-full bg-gold-sheen" style={{ width: `${progress}%` }} />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Episode grid */}
        <div className="mt-14">
          <div className="flex items-center justify-between gap-4">
            <h3 className="font-display text-xl font-bold text-royal-950">
              {category === "All" ? "All Episodes" : category}
            </h3>
            <span className="text-sm font-semibold text-royal-900/55">
              {filtered.length} {filtered.length === 1 ? "result" : "results"}
            </span>
          </div>

          {filtered.length === 0 ? (
            <div className="mt-8 flex flex-col items-center justify-center rounded-3xl border border-dashed border-royal-200 bg-royal-50/50 px-6 py-16 text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-royal-400 shadow-card">
                <Icon name="search" size={26} />
              </span>
              <p className="mt-5 font-display text-lg font-bold text-royal-950">No episodes found</p>
              <p className="mt-1.5 max-w-sm text-sm text-royal-900/60">
                Try a different search term or switch categories to see more of the archive.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setCategory("All");
                }}
                className="btn-outline mt-6 px-5 py-2.5 text-sm"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((ep, i) => (
                <Reveal key={ep.no} delay={(i % 3) * 0.07}>
                  <article className="card group h-full overflow-hidden transition hover:-translate-y-1.5 hover:shadow-lift">
                    <div className="relative aspect-video overflow-hidden">
                      <Image
                        src={images.liveEvent[ep.img]}
                        alt={`${ep.title}, ${ep.teams}`}
                        fill
                        sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-royal-950/70 via-transparent to-transparent" />
                      <div className="absolute left-3 top-3">
                        <Pill tone={pillToneForTag(ep.tag)}>{ep.tag}</Pill>
                      </div>
                      {/* Hover play overlay */}
                      <button
                        type="button"
                        aria-label={`Play ${ep.title}`}
                        className="absolute inset-0 flex items-center justify-center bg-royal-950/0 transition group-hover:bg-royal-950/35"
                      >
                        <span className="flex h-14 w-14 scale-90 items-center justify-center rounded-full bg-gold-sheen text-royal-950 opacity-0 shadow-glow transition group-hover:scale-100 group-hover:opacity-100">
                          <Icon name="play" size={24} />
                        </span>
                      </button>
                    </div>
                    <div className="p-5">
                      <p className="text-xs font-semibold uppercase tracking-wider text-royal-700">{ep.no}</p>
                      <h4 className="mt-1.5 font-display text-lg font-bold text-royal-950">{ep.title}</h4>
                      <p className="mt-1 text-sm text-royal-900/60">{ep.teams}</p>
                      <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-royal-900/55">
                        <Icon name="clock" size={14} className="text-royal-400" />
                        {ep.duration}
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          )}
        </div>

        {/* Social share flourish */}
        <Reveal delay={0.1}>
          <div className="mt-14 flex flex-col items-center justify-between gap-5 rounded-3xl border border-royal-100 bg-royal-50/60 p-6 sm:flex-row">
            <div>
              <p className="font-display text-base font-bold text-royal-950">Loving the show?</p>
              <p className="mt-0.5 text-sm text-royal-900/60">Share Brain Champions with your friends.</p>
            </div>
            <div className="flex items-center gap-2.5">
              {(["youtube", "instagram", "facebook", "x", "tiktok"] as IconName[]).map((s) => {
                const share: Record<string, string> = {
                  facebook: "https://www.facebook.com/sharer/sharer.php?u=https://brainchampionstv.org",
                  x: "https://twitter.com/intent/tweet?text=Watch%20Brain%20Champions%20TV&url=https://brainchampionstv.org",
                  youtube: "https://www.youtube.com/results?search_query=Brain+Champions+TV",
                  instagram: "https://www.instagram.com/",
                  tiktok: "https://www.tiktok.com/",
                };
                return (
                  <a
                    key={s}
                    href={share[s]}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Share on ${s}`}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-royal-100 bg-white text-royal-700 transition hover:-translate-y-0.5 hover:border-royal-300 hover:text-royal-900"
                  >
                    <Icon name={s} size={18} />
                  </a>
                );
              })}
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
