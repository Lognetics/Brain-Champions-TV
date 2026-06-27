"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { images } from "@/lib/site";
import Countdown from "./Countdown";
import Icon from "./Icon";

const ease = [0.16, 1, 0.3, 1] as const;

export default function Hero() {
  const collage = [images.liveEvent[0], images.liveEvent[7], images.liveEvent[3], images.liveEvent[14]];

  return (
    <section className="relative overflow-hidden bg-royal-fade pt-28 text-white sm:pt-32">
      {/* Decorative layers */}
      <div className="absolute inset-0 bg-royal-grid bg-[size:48px_48px] opacity-30" />
      <div className="absolute -left-32 top-10 h-80 w-80 rounded-full bg-royal-500/30 blur-[100px]" />
      <div className="absolute -right-20 top-1/3 h-96 w-96 rounded-full bg-gold-400/20 blur-[120px]" />

      <div className="container-bc relative z-10 grid items-center gap-12 pb-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:pb-24">
        {/* Left — copy */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="flex flex-wrap items-center gap-3"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-red-400/40 bg-red-500/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-red-200">
              <span className="live-dot" /> On Air Nationwide
            </span>
            <span className="eyebrow-dark">Season 2 · Now Showing</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease }}
            className="h-display mt-6 text-4xl sm:text-5xl lg:text-[3.75rem]"
          >
            Empowering Young Minds,{" "}
            <span className="text-gradient-gold">Shaping Futures.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease }}
            className="mt-6 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg"
          >
            Brain Champions is an engaging, fast-paced academic quiz TV show that brings together
            high-achieving students from across the country to compete in a battle of academic
            intellect and quick thinking.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <Link href="/watch" className="btn-gold px-6 py-3.5 text-base">
              <Icon name="play" size={18} /> Watch Live
            </Link>
            <Link href="/register" className="btn-ghost px-6 py-3.5 text-base">
              Register Your School
            </Link>
            <Link href="/vote" className="btn-ghost px-6 py-3.5 text-base">
              <Icon name="vote" size={18} /> Vote Now
            </Link>
          </motion.div>

          {/* Countdown */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4, ease }}
            className="mt-10 flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">
                Next Broadcast In
              </p>
              <p className="mt-1 text-sm text-white/60">Saturdays · 7:00 PM · AIT Network</p>
            </div>
            <Countdown />
          </motion.div>
        </div>

        {/* Right — real photo collage */}
        <div className="relative mx-auto hidden w-full max-w-md lg:block">
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease }}
            className="relative aspect-[4/5]"
          >
            {collage.map((src, i) => {
              const layout = [
                "left-0 top-0 w-[58%] rotate-[-5deg] z-20",
                "right-0 top-8 w-[46%] rotate-[4deg] z-10",
                "left-4 bottom-0 w-[50%] rotate-[3deg] z-30",
                "right-2 bottom-10 w-[40%] rotate-[-6deg] z-0",
              ][i];
              return (
                <motion.div
                  key={src}
                  animate={{ y: [0, i % 2 ? -10 : 10, 0] }}
                  transition={{ duration: 6 + i, repeat: Infinity, ease: "easeInOut" }}
                  className={`absolute overflow-hidden rounded-2xl border-4 border-white/90 shadow-lift ${layout}`}
                >
                  <Image
                    src={src}
                    alt="Brain Champions live show"
                    width={420}
                    height={520}
                    sizes="40vw"
                    className="h-full w-full object-cover"
                  />
                </motion.div>
              );
            })}
            {/* Floating trophy badge */}
            <motion.div
              animate={{ rotate: [0, 6, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-4 top-1/2 z-40 flex items-center gap-2 rounded-2xl bg-gold-sheen px-4 py-3 text-royal-950 shadow-glow"
            >
              <Icon name="trophy" size={22} />
              <div className="leading-tight">
                <p className="text-lg font-extrabold">₦1M</p>
                <p className="text-[10px] font-bold uppercase tracking-wide">Grand Prize</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="relative z-10">
        <svg viewBox="0 0 1440 80" className="block h-12 w-full fill-white sm:h-16" preserveAspectRatio="none">
          <path d="M0 80 L1440 80 L1440 28 C1080 72 360 0 0 36 Z" />
        </svg>
      </div>
    </section>
  );
}
