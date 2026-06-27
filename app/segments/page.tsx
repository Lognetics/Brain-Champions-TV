import type { Metadata } from "next";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import Icon, { IconName } from "@/components/Icon";
import { PageHero, SectionHeading, Pill, CTAButton, Eyebrow } from "@/components/ui";
import { segments, subjects } from "@/lib/site";

export const metadata: Metadata = {
  title: "Show Segments | Brain Champions TV",
  description:
    "Explore every round of Brain Champions TV — from rapid-fire Trivia and the Spelling Bee to the collaborative Brain Stormer, plus the challenge categories coming next season.",
};

// --- Local data ------------------------------------------------------------
// Plausible sample questions written to fit each segment. Keyed by slug.
const sampleQuestions: Record<
  string,
  { q: string; a: string }[]
> = {
  "brain-champions-trivia": [
    { q: "What is the capital city of Nigeria?", a: "Abuja" },
    { q: "Which planet in our solar system is known as the Red Planet?", a: "Mars" },
    { q: "Who wrote the novel “Things Fall Apart”?", a: "Chinua Achebe" },
  ],
  "spelling-bee": [
    {
      q: "PHOTOSYNTHESIS",
      a: "The process by which green plants use sunlight to make food from carbon dioxide and water.",
    },
    {
      q: "PARLIAMENT",
      a: "The highest law-making body of a country, made up of elected representatives.",
    },
    {
      q: "RHOMBUS",
      a: "A four-sided plane figure with all sides of equal length.",
    },
  ],
  "brain-stormer": [
    {
      q: "Mathematics: A train travels 240 km in 3 hours. What is its average speed in km/h?",
      a: "80 km/h",
    },
    {
      q: "Mathematics: Solve for x if 3x + 7 = 25.",
      a: "x = 6",
    },
    {
      q: "Science: Which gas do plants absorb from the atmosphere during photosynthesis?",
      a: "Carbon dioxide (CO₂)",
    },
  ],
};

// Extended segment ideas from the brand's roadmap.
const moreCategories: { name: string; icon: IconName; blurb: string }[] = [
  { name: "Lightning Round", icon: "bolt", blurb: "Sudden-death rapid questions where a single second decides the win." },
  { name: "Bonus Challenge", icon: "spark", blurb: "High-risk, high-reward questions that can swing an entire episode." },
  { name: "Visual Challenge", icon: "search", blurb: "Identify maps, diagrams, landmarks and figures from images on screen." },
  { name: "Speed Mathematics", icon: "bolt", blurb: "Mental arithmetic against the clock — no calculators, just sharp minds." },
  { name: "Science Challenge", icon: "brain", blurb: "Biology, chemistry and physics puzzles that reward curiosity." },
  { name: "History Challenge", icon: "book", blurb: "Journey through Nigerian and world history, dates and defining moments." },
  { name: "Geography Challenge", icon: "globe", blurb: "Continents, capitals, rivers and natural wonders across the globe." },
  { name: "Innovation Challenge", icon: "spark", blurb: "Creative problem-solving that celebrates the inventors of tomorrow." },
  { name: "Current Affairs", icon: "press", blurb: "Stay sharp on the news, events and people shaping our world today." },
  { name: "STEM Challenge", icon: "shield", blurb: "Science, technology, engineering and maths combined in one arena." },
];

export default function SegmentsPage() {
  return (
    <>
      <PageHero
        eyebrow="Show Segments"
        title="Every Round, a New"
        highlight="Challenge"
        subtitle="From rapid-fire trivia to collaborative problem-solving, every Brain Champions segment is built to test speed, knowledge and teamwork under pressure."
        crumb="Segments"
      />

      {/* Quick nav */}
      <section className="sticky top-16 z-30 border-b border-royal-100 bg-white/85 backdrop-blur supports-[backdrop-filter]:bg-white/70">
        <div className="container-bc flex flex-wrap items-center gap-2.5 py-4">
          <span className="mr-1 text-xs font-semibold uppercase tracking-wider text-royal-900/45">
            Jump to:
          </span>
          {segments.map((seg) => (
            <a
              key={seg.slug}
              href={`#${seg.slug}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-royal-100 bg-royal-50 px-3.5 py-1.5 text-xs font-semibold text-royal-700 transition hover:border-gold-300 hover:bg-gold-50 hover:text-gold-700"
            >
              <span aria-hidden="true">{seg.emoji}</span>
              {seg.name}
            </a>
          ))}
          <a
            href="#more-categories"
            className="inline-flex items-center gap-1.5 rounded-full border border-royal-100 bg-royal-50 px-3.5 py-1.5 text-xs font-semibold text-royal-700 transition hover:border-gold-300 hover:bg-gold-50 hover:text-gold-700"
          >
            <Icon name="spark" size={14} /> More
          </a>
        </div>
      </section>

      {/* Detailed segment sections */}
      {segments.map((seg, i) => {
        const flip = i % 2 === 1;
        const samples = sampleQuestions[seg.slug] ?? [];
        return (
          <section
            key={seg.slug}
            id={seg.slug}
            className={`scroll-mt-28 ${
              i % 2 === 1 ? "bg-royal-50/60" : "bg-white"
            }`}
          >
            <div className="container-bc py-20 sm:py-24">
              <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
                {/* Visual */}
                <Reveal className={flip ? "lg:order-2" : "lg:order-1"}>
                  <div className="relative">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border-4 border-white shadow-lift">
                      <Image
                        src={seg.image}
                        alt={`${seg.name} round`}
                        fill
                        sizes="(max-width:1024px) 100vw, 50vw"
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-royal-950/50 via-transparent to-transparent" />
                    </div>
                    <div className="absolute -left-4 -top-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gold-sheen font-display text-2xl font-extrabold text-royal-950 shadow-glow sm:-left-6 sm:-top-6 sm:h-20 sm:w-20 sm:text-3xl">
                      {seg.no}
                    </div>
                    <div className="absolute -bottom-5 right-6 flex items-center gap-2 rounded-2xl bg-royal-900 px-4 py-3 text-white shadow-lift">
                      <span className="text-2xl" aria-hidden="true">
                        {seg.emoji}
                      </span>
                      <span className="font-display text-sm font-bold">
                        Segment {seg.no}
                      </span>
                    </div>
                  </div>
                </Reveal>

                {/* Content */}
                <div className={flip ? "lg:order-1" : "lg:order-2"}>
                  <SectionHeading
                    eyebrow={`Segment ${seg.no}`}
                    title={seg.name}
                  />
                  <Reveal delay={0.1}>
                    <p className="mt-5 text-base leading-relaxed text-royal-900/70 sm:text-lg">
                      {seg.description}
                    </p>
                  </Reveal>

                  <Reveal delay={0.15}>
                    <div className="mt-5 flex flex-wrap items-center gap-2">
                      <span className="text-xs font-semibold uppercase tracking-wider text-royal-900/45">
                        Focus:
                      </span>
                      <Pill tone="gold">
                        <Icon name="brain" size={14} /> {seg.focus}
                      </Pill>
                    </div>
                  </Reveal>

                  <div className="mt-7 grid gap-5 sm:grid-cols-2">
                    {/* Scoring */}
                    <Reveal delay={0.2}>
                      <div className="card h-full p-6">
                        <div className="flex items-center gap-2.5">
                          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-royal-50 text-royal-700">
                            <Icon name="trophy" size={20} />
                          </span>
                          <h3 className="font-display text-lg font-bold text-royal-950">
                            Scoring
                          </h3>
                        </div>
                        <ul className="mt-4 space-y-3">
                          {seg.scoring.map((rule) => (
                            <li
                              key={rule}
                              className="flex items-start gap-2.5 text-sm text-royal-900/75"
                            >
                              <Icon
                                name="check"
                                size={18}
                                className="mt-0.5 shrink-0 text-gold-500"
                              />
                              <span>{rule}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </Reveal>

                    {/* Sample Questions */}
                    <Reveal delay={0.25}>
                      <div className="card h-full p-6">
                        <div className="flex items-center gap-2.5">
                          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-royal-50 text-royal-700">
                            <Icon name="spark" size={20} />
                          </span>
                          <h3 className="font-display text-lg font-bold text-royal-950">
                            Sample Questions
                          </h3>
                        </div>
                        <ol className="mt-4 space-y-3.5">
                          {samples.map((s, qi) => (
                            <li key={s.q} className="flex gap-3">
                              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold-sheen text-xs font-bold text-royal-950">
                                {qi + 1}
                              </span>
                              <div>
                                <p className="text-sm font-semibold text-royal-950">
                                  {s.q}
                                </p>
                                <p className="mt-0.5 text-xs text-royal-900/55">
                                  <span className="font-semibold text-gold-600">
                                    Answer:
                                  </span>{" "}
                                  {s.a}
                                </p>
                              </div>
                            </li>
                          ))}
                        </ol>
                      </div>
                    </Reveal>
                  </div>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {/* More challenge categories */}
      <section
        id="more-categories"
        className="relative scroll-mt-28 overflow-hidden bg-royal-fade py-20 text-white sm:py-24"
      >
        <div className="absolute inset-0 bg-royal-grid bg-[size:46px_46px] opacity-30" />
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gold-400/20 blur-3xl" />
        <div className="container-bc relative z-10">
          <SectionHeading
            dark
            align="center"
            eyebrow="On the Roadmap"
            title="More Challenge"
            highlight="Categories"
            subtitle="As Brain Champions grows, so does the arena. Here are the new rounds and challenge categories joining the show."
          />
          <div className="mx-auto mt-14 grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {moreCategories.map((cat, i) => (
              <Reveal key={cat.name} delay={(i % 3) * 0.08}>
                <div className="group flex h-full flex-col rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur transition hover:-translate-y-1 hover:border-gold-400/40">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-gold-300 transition group-hover:bg-gold-sheen group-hover:text-royal-950">
                    <Icon name={cat.icon} size={24} />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-bold text-white">
                    {cat.name}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-white/65">
                    {cat.blurb}
                  </p>
                  <div className="mt-4">
                    <Pill tone="gold">
                      <Icon name="clock" size={13} /> Coming Soon
                    </Pill>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.2}>
            <div className="mx-auto mt-12 flex max-w-3xl flex-wrap items-center justify-center gap-2">
              <span className="mr-1 text-xs font-semibold uppercase tracking-wider text-white/45">
                Subjects in play:
              </span>
              {subjects.map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-white/75"
                >
                  {s}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="container-bc py-20 sm:py-24">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-royal-900 p-8 text-white sm:p-12 lg:p-16">
          <div className="absolute inset-0 bg-royal-grid bg-[size:40px_40px] opacity-20" />
          <div className="absolute -right-16 -top-16 h-72 w-72 rounded-full bg-gold-400/20 blur-3xl" />
          <div className="relative z-10 mx-auto max-w-2xl text-center">
            <Eyebrow dark>Ready to Compete?</Eyebrow>
            <h2 className="h-display mt-5 text-3xl sm:text-4xl lg:text-5xl">
              Think Your School Has What It{" "}
              <span className="text-gradient-gold">Takes?</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-white/75">
              Register your team for the next season, or tune in to watch the
              brightest students battle it out across every segment.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <CTAButton href="/register" variant="gold">
                Register Your School
              </CTAButton>
              <CTAButton href="/watch" variant="ghost">
                Watch Episodes
              </CTAButton>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
