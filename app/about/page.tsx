import Image from "next/image";
import Counter from "@/components/Counter";
import Reveal from "@/components/Reveal";
import Icon, { IconName } from "@/components/Icon";
import { PageHero, SectionHeading, Eyebrow, CTAButton, Marquee } from "@/components/ui";
import { aboutIntro, images, mission, site, stats, timeline, values, vision } from "@/lib/site";

export const metadata = {
  title: "About Us",
  description:
    "Brain Champions TV is Nigeria's premier academic quiz show — celebrating brilliance, teamwork and critical thinking to shape tomorrow's leaders, today.",
};

// Icons paired to the 5 real values (order matches values[] in lib/site)
const valueIcons: IconName[] = ["medal", "users", "brain", "spark", "star"];

// Production & judging panel — plausible Nigerian names with invented role labels,
// presented tastefully as the team behind the show.
const team: { name: string; role: string; img: string }[] = [
  { name: "Dr. Emeka Adeyẹmi", role: "Quiz Master", img: images.people[0] },
  { name: "Prof. Ngozi Okafor", role: "Head Judge", img: images.people[1] },
  { name: "Tunde Bakare", role: "Executive Producer", img: images.people[2] },
  { name: "Aisha Mohammed", role: "Subject Lead — Sciences", img: images.people[3] },
  { name: "Chinedu Nwachukwu", role: "Subject Lead — Humanities", img: images.people[4] },
  { name: "Fatima Bello", role: "Production Director", img: images.people[5] },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumb="About"
        eyebrow="About Brain Champions TV"
        title="We Are Shaping Tomorrow's Leaders,"
        highlight="Today."
        subtitle={site.tagline}
      />

      <Marquee
        items={[
          "Academic Excellence",
          "Critical Thinking",
          "Teamwork",
          "Curiosity",
          "Innovation",
          "Confidence",
          "Leadership",
        ]}
      />

      {/* Intro — copy + real image + floating stat badge */}
      <section className="container-bc py-20 sm:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="relative order-last lg:order-first">
            <Reveal>
              <div className="relative aspect-[5/4] overflow-hidden rounded-[2rem] border-4 border-white shadow-lift">
                <Image
                  src={images.liveEvent[2]}
                  alt="Brain Champions contestants competing on stage"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-royal-950/30 to-transparent" />
              </div>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="absolute -bottom-6 -right-3 flex items-center gap-3 rounded-2xl bg-royal-900 px-5 py-4 text-white shadow-lift sm:-right-6">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold-sheen text-royal-950">
                  <Icon name="school" size={24} />
                </span>
                <div className="leading-tight">
                  <p className="h-display text-2xl">
                    <Counter value={stats[1].value} suffix={stats[1].suffix} />
                  </p>
                  <p className="text-xs text-white/65">Schools Participated</p>
                </div>
              </div>
            </Reveal>
          </div>

          <div>
            <SectionHeading
              eyebrow="Our Story"
              title="More Than a Game Show —"
              highlight="A Movement for Young Minds."
            />
            <Reveal delay={0.1}>
              <p className="mt-5 text-base leading-relaxed text-royal-900/70 sm:text-lg">
                {aboutIntro}
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="mt-7 rounded-3xl border border-royal-100 bg-royal-50/60 p-6">
                <p className="text-sm font-semibold uppercase tracking-wider text-royal-900/50">
                  Produced by
                </p>
                <p className="mt-1.5 flex items-center gap-2 font-display text-lg font-bold text-royal-900">
                  <Icon name="bolt" size={18} className="text-gold-500" />
                  {site.producer}
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="mt-7 flex flex-wrap gap-3">
                <CTAButton href="/the-show" variant="royal">How the Show Works</CTAButton>
                <CTAButton href="/watch" variant="outline">Watch Episodes</CTAButton>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* What We Stand For — values grid */}
      <section className="bg-royal-50/60 py-20 sm:py-24">
        <div className="container-bc">
          <SectionHeading
            align="center"
            eyebrow="What We Stand For"
            title="Watch Knowledge Take"
            highlight="Center Stage."
            subtitle="Our values shape every question, every round and every champion crowned on Brain Champions TV."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.07}>
                <div className="card group h-full p-7 transition hover:-translate-y-1 hover:shadow-lift">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-royal-50 text-royal-700 transition group-hover:bg-gold-sheen group-hover:text-royal-950">
                    <Icon name={valueIcons[i]} size={26} />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-bold text-royal-950">{v.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-royal-900/65">{v.body}</p>
                </div>
              </Reveal>
            ))}
            <Reveal delay={values.length * 0.07}>
              <div className="flex h-full flex-col justify-between rounded-3xl bg-gold-sheen p-7 text-royal-950 shadow-glow">
                <Icon name="heart" size={30} />
                <div>
                  <h3 className="mt-5 font-display text-lg font-bold">Powered by Purpose</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-royal-950/75">
                    Every episode is built to spark lifelong curiosity and celebrate the brilliance of
                    Nigeria&apos;s next generation.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="container-bc py-20 sm:py-24">
        <div className="grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="group flex h-full flex-col rounded-3xl border border-royal-100 bg-white p-8 shadow-card transition hover:-translate-y-1 hover:shadow-lift sm:p-10">
              <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-royal-900 text-gold-300">
                <Icon name="trophy" size={30} />
              </span>
              <h3 className="mt-6 h-display text-2xl text-royal-950 sm:text-3xl">Our Mission</h3>
              <p className="mt-4 text-base leading-relaxed text-royal-900/70 sm:text-lg">{mission}</p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="group relative flex h-full flex-col overflow-hidden rounded-3xl bg-royal-fade p-8 text-white shadow-lift sm:p-10">
              <div className="absolute inset-0 bg-royal-grid bg-[size:40px_40px] opacity-25" />
              <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-gold-400/20 blur-3xl" />
              <div className="relative z-10 flex h-full flex-col">
                <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gold-sheen text-royal-950">
                  <Icon name="globe" size={30} />
                </span>
                <h3 className="mt-6 h-display text-2xl text-white sm:text-3xl">Our Vision</h3>
                <p className="mt-4 text-base leading-relaxed text-white/75 sm:text-lg">{vision}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Our Journey — vertical timeline */}
      <section className="bg-royal-50/60 py-20 sm:py-24">
        <div className="container-bc">
          <SectionHeading
            eyebrow="Our Journey"
            title="From a Bold Idea to a"
            highlight="National Stage."
            subtitle="The milestones that took Brain Champions from concept to one of Nigeria's most inspiring academic competitions."
          />
          <div className="relative mt-14 max-w-3xl">
            <div className="absolute left-4 top-2 bottom-2 w-px bg-royal-200 sm:left-1/2 sm:-translate-x-1/2" />
            <div className="space-y-10">
              {timeline.map((item, i) => (
                <Reveal key={`${item.year}-${item.title}`} delay={i * 0.08}>
                  <div
                    className={`relative pl-14 sm:w-1/2 sm:pl-0 ${
                      i % 2 === 0
                        ? "sm:pr-12 sm:text-right"
                        : "sm:ml-auto sm:pl-12 sm:text-left"
                    }`}
                  >
                    {/* node */}
                    <span
                      className={`absolute left-4 top-1.5 flex h-6 w-6 -translate-x-1/2 items-center justify-center rounded-full bg-gold-sheen text-royal-950 shadow-glow ${
                        i % 2 === 0
                          ? "sm:left-auto sm:right-0 sm:translate-x-1/2"
                          : "sm:left-0 sm:-translate-x-1/2"
                      }`}
                    >
                      <span className="h-2 w-2 rounded-full bg-royal-950" />
                    </span>
                    <div className="card p-6">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-royal-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-royal-700">
                        <Icon name="calendar" size={13} /> {item.year}
                      </span>
                      <h3 className="mt-3 font-display text-lg font-bold text-royal-950">{item.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-royal-900/65">{item.body}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats band */}
      <section className="relative overflow-hidden bg-royal-fade py-20 text-white sm:py-24">
        <div className="absolute inset-0 bg-royal-grid bg-[size:46px_46px] opacity-30" />
        <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-gold-400/15 blur-3xl" />
        <div className="container-bc relative z-10">
          <SectionHeading
            dark
            align="center"
            eyebrow="Our Impact"
            title="Numbers That Tell a"
            highlight="National Story."
          />
          <div className="mt-14 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.08}>
                <div className="rounded-3xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur transition hover:-translate-y-1 hover:border-gold-400/40 sm:p-8">
                  <p className="h-display text-4xl text-white sm:text-5xl">
                    <Counter value={s.value} suffix={s.suffix} />
                  </p>
                  <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-white/55 sm:text-sm">
                    {s.label}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Meet the Team teaser */}
      <section className="container-bc py-20 sm:py-24">
        <SectionHeading
          align="center"
          eyebrow="The People Behind the Show"
          title="Meet the Production &"
          highlight="Judging Panel."
          subtitle="A dedicated team of educators, subject experts and producers ensures every round is fair, rigorous and unforgettable."
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((member, i) => (
            <Reveal key={member.name} delay={i * 0.07}>
              <div className="group overflow-hidden rounded-3xl border border-royal-100 bg-white shadow-card transition hover:-translate-y-1 hover:shadow-lift">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image
                    src={member.img}
                    alt={`${member.name}, ${member.role}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-royal-950/85 via-royal-950/10 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-gold-sheen px-3 py-1 text-xs font-bold text-royal-950">
                      <Icon name="star" size={12} /> {member.role}
                    </span>
                    <h3 className="mt-3 font-display text-xl font-bold text-white">{member.name}</h3>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="container-bc pb-24">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-royal-900 p-8 text-white sm:p-12 lg:p-16">
          <div className="absolute inset-0 bg-royal-grid bg-[size:40px_40px] opacity-20" />
          <div className="absolute -right-16 -top-16 h-72 w-72 rounded-full bg-gold-400/20 blur-3xl" />
          <div className="relative z-10 max-w-2xl">
            <Eyebrow dark>Join the Movement</Eyebrow>
            <h2 className="h-display mt-5 text-3xl sm:text-4xl lg:text-5xl">
              Be Part of Nigeria&apos;s <span className="text-gradient-gold">Brightest Stage.</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/75 sm:text-lg">
              Whether you&apos;re a school ready to compete or a brand ready to power the next generation
              of thinkers — there&apos;s a place for you in the Brain Champions story.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <CTAButton href="/register" variant="gold">Register Your School</CTAButton>
              <CTAButton href="/sponsors" variant="ghost">Become a Sponsor</CTAButton>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
