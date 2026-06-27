import Link from "next/link";
import { ReactNode } from "react";
import Icon from "./Icon";
import Reveal from "./Reveal";

export function Eyebrow({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <span className={dark ? "eyebrow-dark" : "eyebrow"}>
      <span className="inline-block h-1.5 w-1.5 rounded-full bg-gold-400" />
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  highlight,
  subtitle,
  align = "left",
  dark = false,
}: {
  eyebrow?: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  align?: "left" | "center";
  dark?: boolean;
}) {
  return (
    <div className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      {eyebrow && (
        <Reveal>
          <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
        </Reveal>
      )}
      <Reveal delay={0.05}>
        <h2 className={`h-display mt-4 text-3xl sm:text-4xl lg:text-[2.75rem] ${dark ? "text-white" : "text-royal-950"}`}>
          {title} {highlight && <span className="text-gradient-gold">{highlight}</span>}
        </h2>
      </Reveal>
      {subtitle && (
        <Reveal delay={0.1}>
          <p className={`mt-4 text-base leading-relaxed sm:text-lg ${dark ? "text-white/70" : "text-royal-900/65"}`}>
            {subtitle}
          </p>
        </Reveal>
      )}
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  highlight,
  subtitle,
  crumb,
}: {
  eyebrow?: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  crumb: string;
}) {
  return (
    <section className="relative overflow-hidden bg-royal-fade pt-32 pb-16 text-white sm:pt-36 sm:pb-20">
      <div className="absolute inset-0 bg-royal-grid bg-[size:46px_46px] opacity-40" />
      <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gold-400/20 blur-3xl" />
      <div className="absolute -left-20 bottom-0 h-64 w-64 rounded-full bg-royal-500/30 blur-3xl" />
      <div className="container-bc relative z-10">
        <Reveal>
          <nav className="mb-6 flex items-center gap-2 text-xs font-medium text-white/55">
            <Link href="/" className="hover:text-white">Home</Link>
            <Icon name="chevron" size={14} className="-rotate-90" />
            <span className="text-gold-300">{crumb}</span>
          </nav>
        </Reveal>
        {eyebrow && (
          <Reveal delay={0.05}>
            <Eyebrow dark>{eyebrow}</Eyebrow>
          </Reveal>
        )}
        <Reveal delay={0.1}>
          <h1 className="h-display mt-5 max-w-4xl text-4xl sm:text-5xl lg:text-6xl">
            {title} {highlight && <span className="text-gradient-gold">{highlight}</span>}
          </h1>
        </Reveal>
        {subtitle && (
          <Reveal delay={0.15}>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">{subtitle}</p>
          </Reveal>
        )}
      </div>
    </section>
  );
}

export function Marquee({ items, dark = false }: { items: string[]; dark?: boolean }) {
  const doubled = [...items, ...items];
  return (
    <div className={`relative overflow-hidden border-y py-4 ${dark ? "border-white/10 bg-royal-950" : "border-royal-100 bg-royal-50"}`}>
      <div className="marquee-track gap-10">
        {doubled.map((item, i) => (
          <span key={i} className="flex items-center gap-10 whitespace-nowrap">
            <span className={`font-display text-lg font-bold ${dark ? "text-white/85" : "text-royal-800"}`}>{item}</span>
            <Icon name="star" size={16} className="text-gold-400" />
          </span>
        ))}
      </div>
    </div>
  );
}

export function Pill({ children, tone = "royal" }: { children: ReactNode; tone?: "royal" | "gold" | "green" | "red" }) {
  const tones = {
    royal: "bg-royal-50 text-royal-700 border-royal-100",
    gold: "bg-gold-50 text-gold-700 border-gold-200",
    green: "bg-emerald-50 text-emerald-700 border-emerald-200",
    red: "bg-red-50 text-red-600 border-red-200",
  };
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${tones[tone]}`}>
      {children}
    </span>
  );
}

export function CTAButton({
  href,
  children,
  variant = "gold",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: "gold" | "royal" | "ghost" | "outline";
  className?: string;
}) {
  const cls = { gold: "btn-gold", royal: "btn-royal", ghost: "btn-ghost", outline: "btn-outline" }[variant];
  return (
    <Link href={href} className={`${cls} ${className}`}>
      {children}
    </Link>
  );
}
