import Image from "next/image";
import Link from "next/link";
import Hero from "@/components/Hero";
import Counter from "@/components/Counter";
import Reveal from "@/components/Reveal";
import Gallery from "@/components/Gallery";
import FAQAccordion from "@/components/FAQAccordion";
import SponsorMarquee from "@/components/SponsorMarquee";
import Icon, { IconName } from "@/components/Icon";
import { Marquee, SectionHeading, Eyebrow, CTAButton, Pill } from "@/components/ui";
import { faqs, images, segments, site, stats, subjects, whyPoints } from "@/lib/site";

const whyIcon: Record<string, IconName> = {
  medal: "medal", users: "users", brain: "brain", spark: "spark", star: "star",
};

export default function HomePage() {
  return (
    <>
      <Hero />

      <Marquee
        items={["Trivia", "Spelling Bee", "Brain Stormer", "Science", "History", "Geography", "Mathematics", "Technology", "Current Affairs"]}
      />

      {/* Stats */}
      <section className="container-bc -mt-2 py-16 sm:py-20">
        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08}>
              <div className="card flex flex-col items-center justify-center p-6 text-center transition hover:-translate-y-1 hover:shadow-lift sm:p-8">
                <p className="h-display text-4xl text-royal-800 sm:text-5xl">
                  <Counter value={s.value} suffix={s.suffix} />
                </p>
                <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-royal-900/55 sm:text-sm">
                  {s.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Welcome / intro */}
      <section className="container-bc py-12 sm:py-16">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="relative">
            <Reveal>
              <div className="relative overflow-hidden rounded-[2rem] border-4 border-white shadow-lift">
                <Image
                  src={images.liveEvent[5]}
                  alt="Brain Champions contestants on stage"
                  width={720}
                  height={560}
                  className="h-full w-full object-cover"
                />
              </div>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="absolute -bottom-6 -right-4 flex items-center gap-3 rounded-2xl bg-royal-900 px-5 py-4 text-white shadow-lift sm:-right-6">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold-sheen text-royal-950">
                  <Icon name="bolt" size={24} />
                </span>
                <div className="leading-tight">
                  <p className="font-display text-xl font-extrabold">Fast-Paced</p>
                  <p className="text-xs text-white/65">Knowledge in Action</p>
                </div>
              </div>
            </Reveal>
          </div>

          <div>
            <SectionHeading
              eyebrow="Welcome to Brain Champions TV"
              title="The Ultimate Arena for"
              highlight="Academic Excellence."
            />
            <Reveal delay={0.1}>
              <p className="mt-5 text-base leading-relaxed text-royal-900/70">
                Brain Champions is an exciting, fast-paced academic quiz TV show that brings together the
                brightest students from across the nation in a thrilling battle of intellect, speed, and
                precision. It&apos;s more than just a competition — it&apos;s a celebration of knowledge,
                curiosity, and the power of young minds.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <ul className="mt-6 space-y-3">
                {[
                  "🎓 Top students go head-to-head across science, literature, history & technology.",
                  "⚡ Educational, entertaining, and inspiring — your front-row seat to tomorrow's minds.",
                  "🏆 Trophies, certificates, scholarships and sponsored opportunities for winners.",
                ].map((t) => (
                  <li key={t} className="flex items-start gap-3 text-sm text-royal-900/75 sm:text-base">
                    <Icon name="check" size={20} className="mt-0.5 shrink-0 text-gold-500" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="mt-8 flex flex-wrap gap-3">
                <CTAButton href="/about" variant="royal">Read Our Story</CTAButton>
                <CTAButton href="/the-show" variant="outline">How the Show Works</CTAButton>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Show format / segments */}
      <section className="relative overflow-hidden bg-royal-fade py-20 text-white sm:py-24">
        <div className="absolute inset-0 bg-royal-grid bg-[size:46px_46px] opacity-30" />
        <div className="container-bc relative z-10">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              dark
              eyebrow="Brain Champion Live TV Show"
              title="The Show"
              highlight="Format"
              subtitle="From rapid-fire trivia to complex problem-solving, Brain Champions encourages academic excellence, critical thinking, and quick decision-making under pressure."
            />
            <Reveal delay={0.1}>
              <CTAButton href="/segments" variant="gold">Explore All Segments</CTAButton>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {segments.map((seg, i) => (
              <Reveal key={seg.slug} delay={i * 0.1}>
                <Link
                  href={`/segments#${seg.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur transition hover:-translate-y-1.5 hover:border-gold-400/40"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image src={seg.image} alt={seg.name} fill sizes="(max-width:768px) 100vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-royal-950/90 via-royal-950/20 to-transparent" />
                    <span className="absolute left-4 top-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gold-sheen font-display text-lg font-extrabold text-royal-950">
                      {seg.no}
                    </span>
                    <span className="absolute bottom-4 left-4 text-3xl">{seg.emoji}</span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-xl font-bold text-white">{seg.name}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-white/65">{seg.description}</p>
                    <div className="mt-4 flex items-center gap-2 text-sm font-semibold text-gold-300">
                      Learn more <Icon name="arrow" size={16} className="transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why Brain Champions */}
      <section className="container-bc py-20 sm:py-24">
        <SectionHeading
          align="center"
          eyebrow="Why Brain Champions?"
          title="Brains at Work."
          highlight="Champions in Action."
          subtitle="Whether you're a student, parent, educator, or viewer who loves a good challenge, Brain Champions offers a unique window into the incredible capabilities of our youth."
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {whyPoints.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.07}>
              <div className="card group h-full p-7 transition hover:-translate-y-1 hover:shadow-lift">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-royal-50 text-royal-700 transition group-hover:bg-gold-sheen group-hover:text-royal-950">
                  <Icon name={whyIcon[p.icon]} size={26} />
                </span>
                <h3 className="mt-5 font-display text-lg font-bold text-royal-950">{p.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-royal-900/65">{p.body}</p>
              </div>
            </Reveal>
          ))}
          <Reveal delay={0.28}>
            <div className="flex h-full flex-col justify-between rounded-3xl bg-gold-sheen p-7 text-royal-950 shadow-glow">
              <Icon name="book" size={30} />
              <div>
                <h3 className="mt-5 font-display text-lg font-bold">Subjects We Cover</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {subjects.map((s) => (
                    <span key={s} className="rounded-full bg-royal-950/10 px-3 py-1 text-xs font-semibold">{s}</span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Gallery — real moments */}
      <section className="bg-royal-50/60 py-20 sm:py-24">
        <div className="container-bc">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading eyebrow="Moments" title="Inside the" highlight="Arena" subtitle="Real moments from Brain Champions recordings and school activations across the country." />
            <Reveal delay={0.1}><CTAButton href="/watch" variant="royal">Watch Episodes</CTAButton></Reveal>
          </div>
          <div className="mt-12">
            <Gallery images={images.liveEvent.slice(0, 9)} />
          </div>
        </div>
      </section>

      {/* Vote CTA */}
      <section className="container-bc py-20 sm:py-24">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-royal-900 p-8 text-white sm:p-12 lg:p-16">
          <div className="absolute inset-0 bg-royal-grid bg-[size:40px_40px] opacity-20" />
          <div className="absolute -right-16 -top-16 h-72 w-72 rounded-full bg-gold-400/20 blur-3xl" />
          <div className="relative z-10 grid items-center gap-10 lg:grid-cols-[1.3fr_1fr]">
            <div>
              <Eyebrow dark>People&apos;s Choice</Eyebrow>
              <h2 className="h-display mt-5 text-3xl sm:text-4xl lg:text-5xl">
                Vote for Your <span className="text-gradient-gold">Favorite School!</span>
              </h2>
              <p className="mt-4 max-w-xl text-white/75">
                Help decide which school wins the celebrity school award plus ₦1 million cash prize. Brain
                Champions is not just a test of knowledge — it&apos;s about community pride and support.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <CTAButton href="/vote" variant="gold">Cast Your Vote</CTAButton>
                <CTAButton href="/schools" variant="ghost">See Competing Schools</CTAButton>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: "trophy", label: "Celebrity School Award" },
                { icon: "vote", label: "Free & Easy Voting" },
                { icon: "star", label: "Fan Favorite Spotlight" },
                { icon: "spark", label: "People's Choice Bonus" },
              ].map((c) => (
                <div key={c.label} className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">
                  <Icon name={c.icon as IconName} size={24} className="text-gold-300" />
                  <p className="mt-3 text-sm font-semibold">{c.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="container-bc pb-20 sm:pb-24">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHeading eyebrow="Quick Answers" title="Frequently Asked" highlight="Questions" subtitle="Have questions? Contact Brain Champions and our team will be glad to help." />
            <Reveal delay={0.15}>
              <div className="mt-7 rounded-3xl border border-royal-100 bg-white p-6 shadow-card">
                <p className="text-sm font-semibold text-royal-900">Still need help?</p>
                <a href={`mailto:${site.contact.register}`} className="mt-2 flex items-center gap-2 text-royal-700 hover:text-royal-900">
                  <Icon name="mail" size={18} /> {site.contact.register}
                </a>
                <CTAButton href="/contact" variant="outline" className="mt-5 w-full">Contact Us</CTAButton>
              </div>
            </Reveal>
          </div>
          <div className="pt-2">
            <FAQAccordion items={faqs} />
          </div>
        </div>
      </section>

      {/* Sponsors */}
      <section className="border-t border-royal-100 py-14">
        <div className="container-bc">
          <Reveal>
            <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-royal-900/45">
              Proudly supported by our partners &amp; sponsors
            </p>
          </Reveal>
          <div className="mt-8">
            <SponsorMarquee logos={images.sponsors} />
          </div>
          <Reveal delay={0.1}>
            <div className="mt-8 text-center">
              <CTAButton href="/sponsors" variant="outline">Become a Sponsor</CTAButton>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Newsletter */}
      <section className="container-bc pb-24">
        <div className="overflow-hidden rounded-[2rem] bg-gold-sheen p-8 text-royal-950 sm:p-12">
          <div className="grid items-center gap-8 md:grid-cols-[1.2fr_1fr]">
            <div>
              <h2 className="h-display text-2xl sm:text-3xl">Subscribe to Brain Champions!</h2>
              <p className="mt-2 max-w-md text-sm text-royal-950/75">
                Get episode alerts, voting reminders and behind-the-scenes stories delivered to your inbox.
              </p>
            </div>
            <form className="flex flex-col gap-3 sm:flex-row">
              <input
                type="email"
                required
                placeholder="Enter your email"
                className="w-full rounded-full border border-royal-950/15 bg-white/80 px-5 py-3.5 text-sm text-royal-950 outline-none placeholder:text-royal-950/40 focus:border-royal-950/40"
              />
              <button type="submit" className="btn-royal shrink-0 px-7 py-3.5">Subscribe Now</button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
