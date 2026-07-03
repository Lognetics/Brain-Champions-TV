"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import { images } from "@/lib/site";
import Countdown from "./Countdown";
import Icon from "./Icon";

const ease = [0.16, 1, 0.3, 1] as const;

// Each hero slide pairs a real show photo with its own unique headline.
const slides = [
  {
    eyebrow: "Season 2 · Now Showing",
    title: "Empowering Young Minds,",
    highlight: "Shaping Futures.",
    sub: "An engaging, fast-paced academic quiz TV show bringing together high-achieving students from across the country in a battle of intellect and quick thinking.",
    img: images.liveEvent[0],
  },
  {
    eyebrow: "The Ultimate Arena",
    title: "Where Brilliance Meets",
    highlight: "the Spotlight.",
    sub: "Top students go head-to-head across science, literature, history, mathematics and technology, live on national television.",
    img: images.liveEvent[7],
  },
  {
    eyebrow: "Learning, Reimagined",
    title: "Turning Knowledge Into",
    highlight: "Must-Watch TV.",
    sub: "From rapid-fire trivia to collaborative problem-solving, every round rewards speed, teamwork and sharp thinking under pressure.",
    img: images.liveEvent[14],
  },
  {
    eyebrow: "The Road to Glory",
    title: "Champions Are",
    highlight: "Made Here.",
    sub: "Trophies, scholarships and national pride await Nigeria's brightest secondary schools. Participation is completely free.",
    img: images.liveEvent[3],
  },
];

export default function Hero() {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const slide = slides[index];

  const next = useCallback(() => setIndex((i) => (i + 1) % slides.length), []);
  const goto = (i: number) => setIndex(i);

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(next, 5500);
    return () => clearInterval(id);
  }, [next, reduce]);

  return (
    <section className="relative overflow-hidden bg-royal-fade pt-28 text-white sm:pt-32">
      <div className="absolute inset-0 bg-royal-grid bg-[size:48px_48px] opacity-30" />
      <div className="absolute -left-32 top-10 h-80 w-80 rounded-full bg-royal-500/30 blur-[100px]" />
      <div className="absolute -right-20 top-1/3 h-96 w-96 rounded-full bg-gold-400/20 blur-[120px]" />

      <div className="container-bc relative z-10 grid items-center gap-12 pb-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:pb-24">
        {/* Left, sliding copy */}
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-red-400/40 bg-red-500/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-red-200">
              <span className="live-dot" /> On Air Nationwide
            </span>
          </div>

          <div className="relative mt-6 min-h-[15rem] sm:min-h-[16rem] lg:min-h-[17rem]">
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={reduce ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -16 }}
                transition={{ duration: 0.6, ease }}
              >
                <span className="eyebrow-dark">{slide.eyebrow}</span>
                <h1 className="h-display mt-5 text-4xl sm:text-5xl lg:text-[3.5rem]">
                  {slide.title} <span className="text-gradient-gold">{slide.highlight}</span>
                </h1>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
                  {slide.sub}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Slide indicators */}
          <div className="mt-6 flex items-center gap-2.5">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => goto(i)}
                aria-label={`Go to slide ${i + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === index ? "w-8 bg-gold-400" : "w-2.5 bg-white/25 hover:bg-white/50"
                }`}
              />
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/watch" className="btn-gold px-6 py-3.5 text-base">
              <Icon name="play" size={18} /> Watch Live
            </Link>
            <Link href="/register" className="btn-ghost px-6 py-3.5 text-base">
              Register Your School
            </Link>
            <Link href="/vote" className="btn-ghost px-6 py-3.5 text-base">
              <Icon name="vote" size={18} /> Vote Now
            </Link>
          </div>

          <div className="mt-10 flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">Next Broadcast In</p>
              <p className="mt-1 text-sm text-white/60">Saturdays · 7:00 PM · AIT Network</p>
            </div>
            <Countdown />
          </div>
        </div>

        {/* Right, image slider */}
        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border-4 border-white/90 shadow-lift sm:aspect-[5/6]">
            <AnimatePresence mode="popLayout">
              <motion.div
                key={index}
                initial={reduce ? false : { opacity: 0, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduce ? undefined : { opacity: 0, scale: 1.02 }}
                transition={{ duration: 0.8, ease }}
                className="absolute inset-0"
              >
                <Image
                  src={slide.img}
                  alt="Brain Champions live show"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-royal-950/70 via-transparent to-transparent" />
              </motion.div>
            </AnimatePresence>

            {/* Prev / next */}
            <button
              onClick={() => setIndex((i) => (i - 1 + slides.length) % slides.length)}
              aria-label="Previous slide"
              className="absolute left-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur transition hover:bg-white/30"
            >
              <Icon name="arrow" size={18} className="rotate-180" />
            </button>
            <button
              onClick={next}
              aria-label="Next slide"
              className="absolute right-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur transition hover:bg-white/30"
            >
              <Icon name="arrow" size={18} />
            </button>

            {/* Caption chip */}
            <div className="absolute bottom-4 left-4 z-20 rounded-xl bg-royal-950/60 px-3.5 py-2 text-xs font-semibold backdrop-blur">
              <span className="text-gold-300">Live from</span> the Brain Champions arena
            </div>
          </div>

          {/* Floating prize badge */}
          <motion.div
            animate={reduce ? undefined : { rotate: [0, 5, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -right-3 top-8 z-30 flex items-center gap-2 rounded-2xl bg-gold-sheen px-4 py-3 text-royal-950 shadow-glow sm:-right-5"
          >
            <Icon name="trophy" size={22} />
            <div className="leading-tight">
              <p className="text-lg font-extrabold">₦1M</p>
              <p className="text-[10px] font-bold uppercase tracking-wide">Grand Prize</p>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="relative z-10">
        <svg viewBox="0 0 1440 80" className="block h-12 w-full fill-white sm:h-16" preserveAspectRatio="none">
          <path d="M0 80 L1440 80 L1440 28 C1080 72 360 0 0 36 Z" />
        </svg>
      </div>
    </section>
  );
}
