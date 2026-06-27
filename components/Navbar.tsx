"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { nav, site } from "@/lib/site";
import Icon from "./Icon";

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-royal-100 bg-white/85 py-2.5 backdrop-blur-xl"
          : "border-b border-transparent py-4"
      }`}
    >
      <nav className="container-bc flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5" aria-label={site.name}>
          <span className="relative h-10 w-10 overflow-hidden rounded-xl ring-1 ring-royal-100 sm:h-11 sm:w-11">
            <Image src={site.logo} alt={`${site.name} logo`} fill sizes="44px" className="object-cover" />
          </span>
          <span className="leading-none">
            <span className="block font-display text-[15px] font-extrabold tracking-tight text-royal-900 sm:text-base">
              Brain Champions
            </span>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-500">
              Academic TV
            </span>
          </span>
        </Link>

        <ul className="hidden items-center gap-1 xl:flex">
          {nav.map((item) => {
            const active = pathname === item.href;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                    active ? "bg-royal-50 text-royal-800" : "text-royal-900/70 hover:text-royal-900"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2.5">
          <Link href="/watch" className="hidden items-center gap-2 rounded-full border border-royal-100 px-3.5 py-2 text-sm font-semibold text-royal-800 transition hover:bg-royal-50 sm:inline-flex">
            <span className="live-dot" /> Watch Live
          </Link>
          <Link href="/vote" className="btn-gold hidden px-5 py-2.5 sm:inline-flex">
            Vote Now
          </Link>
          <button
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-royal-100 text-royal-900 xl:hidden"
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            <Icon name={open ? "close" : "menu"} size={22} />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 top-0 z-40 bg-royal-950/95 backdrop-blur-xl xl:hidden"
          >
            <div className="container-bc flex h-full flex-col pt-24 pb-10">
              <ul className="flex flex-col gap-1 overflow-y-auto">
                {nav.map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * i }}
                  >
                    <Link
                      href={item.href}
                      className={`flex items-center justify-between border-b border-white/10 py-4 font-display text-2xl font-bold ${
                        pathname === item.href ? "text-gold-300" : "text-white"
                      }`}
                    >
                      {item.label}
                      <Icon name="arrow" size={20} className="text-gold-400" />
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-auto flex flex-col gap-3 pt-8">
                <Link href="/register" className="btn-gold w-full py-3.5 text-base">
                  Register Your School
                </Link>
                <Link href="/watch" className="btn-ghost w-full py-3.5 text-base">
                  <span className="live-dot" /> Watch Live
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
