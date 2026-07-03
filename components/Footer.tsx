import Image from "next/image";
import Link from "next/link";
import { nav, site } from "@/lib/site";
import Icon, { IconName } from "./Icon";

const quickLinks = [
  { label: "The Show", href: "/the-show" },
  { label: "Segments", href: "/segments" },
  { label: "Watch Episodes", href: "/watch" },
  { label: "Leaderboard", href: "/leaderboard" },
  { label: "Newsroom", href: "/newsroom" },
];

const getInvolved = [
  { label: "Register a School", href: "/register" },
  { label: "Vote for a School", href: "/vote" },
  { label: "Become a Sponsor", href: "/sponsors" },
  { label: "Participating Schools", href: "/schools" },
  { label: "Contact Us", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-royal-fade text-white">
      <div className="absolute inset-0 bg-royal-grid bg-[size:46px_46px] opacity-40" />
      <div className="container-bc relative z-10 pt-16 pb-28 md:pb-16">
        {/* CTA strip */}
        <div className="mb-14 grid items-center gap-6 rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur md:grid-cols-[1.4fr_1fr] md:p-10">
          <div>
            <h3 className="h-display text-2xl text-white sm:text-3xl">
              Ready to put your school on the <span className="text-gradient-gold">national stage?</span>
            </h3>
            <p className="mt-2 max-w-xl text-sm text-white/70">
              Participation is absolutely free. Nominate your brightest students and join Africa&apos;s premier academic competition.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row md:flex-col">
            <Link href="/register" className="btn-gold flex-1">Register Your School</Link>
            <Link href="/sponsors" className="btn-ghost flex-1">Become a Sponsor</Link>
          </div>
        </div>

        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Link href="/" className="flex items-center gap-3">
              <span className="relative h-12 w-12 overflow-hidden rounded-xl ring-1 ring-white/20">
                <Image src={site.logo} alt={site.name} fill sizes="48px" className="object-cover" />
              </span>
              <span className="font-display text-lg font-extrabold">Brain Champions</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/65">
              {site.description}
            </p>
            <div className="mt-5 flex gap-2.5">
              {site.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 text-white/80 transition hover:border-gold-400 hover:bg-gold-400 hover:text-royal-950"
                >
                  <Icon name={s.icon as IconName} size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-[0.18em] text-gold-300">Explore</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-white/70">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="link-underline hover:text-white">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-[0.18em] text-gold-300">Get Involved</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-white/70">
              {getInvolved.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="link-underline hover:text-white">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-[0.18em] text-gold-300">Get in Touch</h4>
            <ul className="mt-4 space-y-3 text-sm text-white/70">
              <li className="flex items-start gap-3">
                <Icon name="phone" size={18} className="mt-0.5 text-gold-400" />
                <a href={`tel:${site.contact.phone.replace(/\s/g, "")}`} className="hover:text-white">{site.contact.phone}</a>
              </li>
              <li className="flex items-start gap-3">
                <Icon name="mail" size={18} className="mt-0.5 text-gold-400" />
                <a href={`mailto:${site.contact.email}`} className="hover:text-white">{site.contact.email}</a>
              </li>
              <li className="flex items-start gap-3">
                <Icon name="pin" size={18} className="mt-0.5 text-gold-400" />
                <span>{site.contact.address}</span>
              </li>
            </ul>
            <Link href="/contact" className="btn-gold mt-5 px-5 py-2.5 text-xs">Subscribe to Updates</Link>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row">
          <p>© {new Date().getFullYear()} {site.name}. Produced by {site.producer}.</p>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <Link href="/about" className="hover:text-white">Privacy</Link>
            <Link href="/about" className="hover:text-white">Terms</Link>
            <span className="hidden sm:inline">Empowering Young Minds, Shaping Futures.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
