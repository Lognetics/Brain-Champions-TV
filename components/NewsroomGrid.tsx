"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import Icon from "@/components/Icon";
import { Pill } from "@/components/ui";
import Modal from "@/components/Modal";
import { ArticleContent, Article } from "@/components/ArticleModal";
import { news, images } from "@/lib/site";

// The first article is showcased as a featured hero on the page, so we
// skip index 0 here to avoid duplicating it in the grid.
const gridNews = news.slice(1);

export default function NewsroomGrid() {
  const reduce = useReducedMotion();

  const categories = useMemo(() => {
    const unique = Array.from(new Set(gridNews.map((n) => n.category)));
    return ["All", ...unique];
  }, []);

  const [active, setActive] = useState<string>("All");
  const [selected, setSelected] = useState<Article | null>(null);

  const filtered = useMemo(
    () => (active === "All" ? gridNews : gridNews.filter((n) => n.category === active)),
    [active]
  );

  return (
    <section className="container-bc py-20 sm:py-24">
      {/* Category filter row */}
      <div
        role="tablist"
        aria-label="Filter news by category"
        className="flex flex-wrap items-center gap-2.5"
      >
        {categories.map((cat) => {
          const isActive = cat === active;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActive(cat)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-offset-2 ${
                isActive
                  ? "border-transparent bg-royal-900 text-white shadow-card"
                  : "border-royal-100 bg-white text-royal-700 hover:border-royal-200 hover:bg-royal-50"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="mt-12 rounded-3xl border border-dashed border-royal-100 bg-royal-50/50 p-12 text-center">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-royal-400 shadow-card">
            <Icon name="search" size={26} />
          </span>
          <p className="mt-5 font-display text-lg font-bold text-royal-950">No stories here yet</p>
          <p className="mt-2 text-sm text-royal-900/60">
            Try another category, fresh updates land here every week.
          </p>
        </div>
      ) : (
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item, i) => (
            <motion.li
              key={item.title}
              layout
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: (i % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              <button
                type="button"
                onClick={() => setSelected(item)}
                className="group flex h-full w-full flex-col overflow-hidden rounded-3xl border border-royal-100 bg-white text-left shadow-card transition hover:-translate-y-1.5 hover:shadow-lift focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-offset-2"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={images.liveEvent[item.img]}
                    alt={item.title}
                    fill
                    sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-royal-950/30 to-transparent" />
                  <span className="absolute left-4 top-4">
                    <Pill tone="gold">{item.category}</Pill>
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-1.5 text-xs font-medium text-royal-900/50">
                    <Icon name="calendar" size={14} />
                    <time>{item.date}</time>
                  </div>
                  <h3 className="mt-3 font-display text-lg font-bold leading-snug text-royal-950 transition group-hover:text-royal-700">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-royal-900/65 line-clamp-3">
                    {item.excerpt}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-royal-700">
                    Read more
                    <Icon name="arrow" size={16} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </button>
            </motion.li>
          ))}
        </ul>
      )}

      <Modal open={selected !== null} onClose={() => setSelected(null)} label={selected?.title}>
        {selected && <ArticleContent article={selected} />}
      </Modal>
    </section>
  );
}
