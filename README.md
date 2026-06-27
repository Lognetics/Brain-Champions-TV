# Brain Champions TV

A modern, premium redesign of [Brain Champions TV](https://brainchampionstv.org) — Nigeria's premier academic quiz television show for secondary-school students. Built as a world-class educational broadcast platform: energetic, mobile-first, animated, and accessible.

> **Empowering Young Minds, Shaping Futures.**

## ✨ Highlights

- **12 fully-designed pages** — Home, About, The Show, Segments, Watch, Schools, Leaderboard, Newsroom, Sponsors, Register, Contact, Vote.
- **Real brand content & imagery** preserved from the original site (real show photos, segments, FAQ, stats, contact details).
- **Royal blue + gold** broadcast identity, glassmorphism, smooth scroll, micro-interactions, animated counters, live countdown.
- **Streaming-style Watch hub**, interactive **Leaderboard**, live **Voting platform**, searchable **Schools** directory, multi-track **Registration**, filterable **Newsroom**.
- **Mobile app feel** — sticky bottom tab bar, full-screen menus, touch-optimized.
- **PWA-ready**, SEO-optimized (Open Graph, Twitter cards, JSON-LD `TVSeries` schema, sitemap, robots), WCAG-minded, reduced-motion aware.

## 🛠 Tech Stack

- [Next.js 14](https://nextjs.org) (App Router) + TypeScript
- [Tailwind CSS](https://tailwindcss.com) (custom design system)
- [Framer Motion](https://www.framer.com/motion/) for animation
- `next/image` optimization · `next/font` (Sora + Inter)

## 🚀 Getting Started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve production build
```

## ☁️ Deploy

Optimized for [Vercel](https://vercel.com): import the repo and deploy — zero configuration required. Every route is statically prerendered.

## 📁 Structure

```
app/            # routes (App Router) + metadata, manifest, sitemap, robots
components/     # design system: Navbar, Footer, Hero, Gallery, Countdown, etc.
lib/site.ts     # all content + image map (real brand content)
public/assets/  # real images from the original site
```

## 📝 Notes

This is a front-end build using mock data for dynamic listings (episodes, rankings, news). Backend integration (auth, live voting, payments, CMS, dashboards) is a planned next phase.

---

Produced for Da'ar Communication PLC · AIT Abuja.
