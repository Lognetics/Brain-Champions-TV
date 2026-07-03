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

  // Close the menu on navigation.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Close the menu (and free scroll) when resizing up to desktop.
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1280) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Over the dark hero (not scrolled) use light text; over the white
  // scrolled bar use dark text.
  const light = !scrolled;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-royal-100 bg-white/90 py-2.5 backdrop-blur-xl"
            : "border-b border-transparent py-4"
        }`}
      >
        <nav className="container-bc flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2.5" aria-label={site.name}>
            <span className="relative h-10 w-10 overflow-hidden rounded-xl ring-1 ring-white/20 sm:h-11 sm:w-11">
              <Image src={site.logo} alt={`${site.name} logo`} fill sizes="44px" className="object-cover" />
            </span>
            <span className="leading-none">
              <span
                className={`block font-display text-[15px] font-extrabold tracking-tight sm:text-base ${
                  light ? "text-white" : "text-royal-900"
                }`}
              >
                Brain Champions
              </span>
              <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-400">
                Academic TV
              </span>
            </span>
          </Link>

          <ul className="hidden items-center gap-0.5 xl:flex">
            {nav.map((item) => {
              const active = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`rounded-full px-3 py-2 text-sm font-medium transition-colors ${
                      active
                        ? light
                          ? "bg-white/15 text-white"
                          : "bg-royal-50 text-royal-800"
                        : light
                        ? "text-white/80 hover:text-white"
                        : "text-royal-900/70 hover:text-royal-900"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2.5">
            <Link
              href="/watch"
              className={`hidden items-center gap-2 rounded-full border px-3.5 py-2 text-sm font-semibold transition sm:inline-flex ${
                light
                  ? "border-white/25 text-white hover:bg-white/10"
                  : "border-royal-100 text-royal-800 hover:bg-royal-50"
              }`}
            >
              <span className="live-dot" /> Watch Live
            </Link>
            <Link href="/vote" className="btn-gold hidden px-5 py-2.5 sm:inline-flex">
              Vote Now
            </Link>
            <button
              onClick={() => setOpen(true)}
              className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border transition xl:hidden ${
                light ? "border-white/30 text-white" : "border-royal-100 text-royal-900"
              }`}
              aria-label="Open menu"
              aria-expanded={open}
            >
              <Icon name="menu" size={22} />
            </button>
          </div>
        </nav>
      </header>

      {/* Full-screen mobile menu — its own opaque panel above the header */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[60] flex flex-col bg-royal-950 xl:hidden"
          >
            <div className="absolute inset-0 bg-royal-grid bg-[size:44px_44px] opacity-30" />
            <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-gold-400/15 blur-3xl" />

            {/* Panel top bar */}
            <div className="container-bc relative z-10 flex items-center justify-between py-4">
              <Link href="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
                <span className="relative h-10 w-10 overflow-hidden rounded-xl ring-1 ring-white/20">
                  <Image src={site.logo} alt={site.name} fill sizes="40px" className="object-cover" />
                </span>
                <span className="font-display text-base font-extrabold text-white">Brain Champions</span>
              </Link>
              <button
                onClick={() => setOpen(false)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 text-white"
                aria-label="Close menu"
              >
                <Icon name="close" size={22} />
              </button>
            </div>

            <div className="container-bc relative z-10 flex flex-1 flex-col overflow-y-auto pb-8">
              <ul className="flex flex-col">
                {nav.map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.03 * i + 0.05 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className={`flex items-center justify-between border-b border-white/10 py-3.5 font-display text-xl font-bold ${
                        pathname === item.href ? "text-gold-300" : "text-white"
                      }`}
                    >
                      {item.label}
                      <Icon name="arrow" size={18} className="text-gold-400" />
                    </Link>
                  </motion.li>
                ))}
              </ul>

              <div className="mt-8 flex flex-col gap-3">
                <Link href="/register" onClick={() => setOpen(false)} className="btn-gold w-full py-3.5 text-base">
                  Register Your School
                </Link>
                <Link href="/watch" onClick={() => setOpen(false)} className="btn-ghost w-full py-3.5 text-base">
                  <span className="live-dot" /> Watch Live
                </Link>
              </div>

              <div className="mt-auto flex items-center gap-4 pt-8 text-white/60">
                <a href={`tel:${site.contact.phone.replace(/\s/g, "")}`} className="flex items-center gap-2 text-sm hover:text-white">
                  <Icon name="phone" size={16} /> {site.contact.phone}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
