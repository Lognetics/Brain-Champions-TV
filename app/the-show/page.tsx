import Image from "next/image";
import Reveal from "@/components/Reveal";
import Gallery from "@/components/Gallery";
import FAQAccordion from "@/components/FAQAccordion";
import Icon, { IconName } from "@/components/Icon";
import { PageHero, SectionHeading, Eyebrow, CTAButton, Marquee, Pill } from "@/components/ui";
import { faqs, images, segments, subjects } from "@/lib/site";

export const metadata = {
  title: "The Show",
  description:
    "Inside Brain Champions — how Nigeria's premier academic quiz show works: the segments, scoring system, quiz categories, competition levels, eligibility and rules.",
};

// --- Local data (page-only; no shared files touched) -----------------------

const overviewChips: { label: string; icon: IconName }[] = [
  { label: "Live TV", icon: "live" },
  { label: "Team-based", icon: "users" },
  { label: "Secondary Schools", icon: "school" },
  { label: "Free Entry", icon: "check" },
];

// Icons for the quiz categories (order matches subjects[] in lib/site)
const subjectIcons: IconName[] = [
  "clock", // History
  "book", // Literature
  "brain", // Science
  "spark", // Mathematics
  "globe", // Current Affairs
  "pin", // Geography
  "bolt", // Technology
];

const levels: { no: string; title: string; icon: IconName; body: string }[] = [
  {
    no: "01",
    title: "School Nomination",
    icon: "school",
    body: "Schools register for free and nominate their brightest students through internal trials or academic results.",
  },
  {
    no: "02",
    title: "Group Stage",
    icon: "users",
    body: "Nominated teams are drawn into groups and play a series of episodes, accumulating points across every segment.",
  },
  {
    no: "03",
    title: "Quarter Finals",
    icon: "bolt",
    body: "The highest-scoring teams advance to knockout rounds where a single episode decides who moves on.",
  },
  {
    no: "04",
    title: "Semi Finals",
    icon: "trophy",
    body: "The last four schools face off in high-pressure duels of speed, vocabulary and collaborative problem-solving.",
  },
  {
    no: "05",
    title: "Grand Final",
    icon: "medal",
    body: "Two finalists battle live for the championship trophy, scholarships and national bragging rights.",
  },
];

const eligibility: string[] = [
  "Open to students currently enrolled in secondary schools across the country.",
  "Each school competes as a school-nominated team of selected students.",
  "Students may be chosen via internal competitions or academic performance.",
  "Participation is completely free — there is no registration fee.",
];

const rules: string[] = [
  "Each segment is played under a strict timer; answers given after time are not scored.",
  "Only the nominated team members may answer during a recorded episode.",
  "In the Brain Stormer, teams answer collaboratively after agreeing on one response.",
  "A wrong answer may be opened to the opposing team for a bounce-back point.",
  "The judges' ruling on every question is final and binding.",
  "All teams compete with the same question difficulty and identical timing.",
];

const scoringSummary: { value: string; label: string; icon: IconName }[] = [
  { value: "20", label: "Trivia questions in a 2-minute blitz", icon: "bolt" },
  { value: "15s", label: "Per word in the Spelling Bee", icon: "clock" },
  { value: "2 pts", label: "Per correct Brain Stormer answer", icon: "brain" },
  { value: "1 pt", label: "Bounce-back for correcting a rival", icon: "spark" },
];

export default function TheShowPage() {
  return (
    <>
      <PageHero
        crumb="The Show"
        eyebrow="The Competition"
        title="Inside"
        highlight="Brain Champions"
        subtitle="A fast-paced academic battle where the nation's sharpest secondary-school teams go head-to-head in rapid-fire trivia, spelling and collaborative problem-solving — all under the pressure of a live TV stage."
      />

      <Marquee
        items={[
          "Rapid-Fire Trivia",
          "Spelling Bee",
          "Brain Stormer",
          "Live TV",
          "Team-Based",
          "Free Entry",
          "Secondary Schools",
          "National Stage",
        ]}
      />

      {/* 2. Overview ---------------------------------------------------------- */}
      <section className="container-bc py-20 sm:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="The Big Picture"
              title="How the"
              highlight="Competition Works."
            />
            <Reveal delay={0.1}>
              <p className="mt-5 text-base leading-relaxed text-royal-900/70 sm:text-lg">
                Brain Champions encourages academic excellence, critical thinking, and quick
                decision-making under pressure. Every episode is built around three signature
                segments that test what students know — and how fast and clearly they can think
                when the clock is running and the cameras are rolling.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="mt-7 flex flex-wrap gap-2.5">
                {overviewChips.map((c) => (
                  <Pill key={c.label} tone="royal">
                    <Icon name={c.icon} size={14} className="text-gold-500" />
                    {c.label}
                  </Pill>
                ))}
              </div>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="mt-8 flex flex-wrap gap-3">
                <CTAButton href="/segments" variant="royal">Explore the Segments</CTAButton>
                <CTAButton href="/register" variant="outline">Register Your School</CTAButton>
              </div>
            </Reveal>
          </div>

          <div className="relative order-first lg:order-last">
            <Reveal>
              <div className="relative aspect-[5/4] overflow-hidden rounded-[2rem] border-4 border-white shadow-lift">
                <Image
                  src={images.wide[1]}
                  alt="Brain Champions teams competing on the live TV stage"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-royal-950/30 to-transparent" />
              </div>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="absolute -bottom-6 -left-3 flex items-center gap-3 rounded-2xl bg-royal-900 px-5 py-4 text-white shadow-lift sm:-left-6">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold-sheen text-royal-950">
                  <Icon name="bolt" size={24} />
                </span>
                <div className="leading-tight">
                  <p className="font-display text-xl font-extrabold">3 Segments</p>
                  <p className="text-xs text-white/65">One Live Battle</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. Competition Format — alternating rows ----------------------------- */}
      <section className="bg-royal-50/60 py-20 sm:py-24">
        <div className="container-bc">
          <SectionHeading
            align="center"
            eyebrow="Competition Format"
            title="Three Segments,"
            highlight="One Champion."
            subtitle="Every episode moves through the same three rounds — each rewarding a different blend of speed, knowledge and teamwork."
          />

          <div className="mt-16 space-y-16 sm:space-y-20">
            {segments.map((seg, i) => {
              const reversed = i % 2 === 1;
              return (
                <div
                  key={seg.slug}
                  className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14"
                >
                  {/* Image */}
                  <Reveal delay={0.05} className={reversed ? "lg:order-last" : ""}>
                    <div className="relative aspect-[16/11] overflow-hidden rounded-[2rem] border-4 border-white shadow-lift">
                      <Image
                        src={seg.image}
                        alt={seg.name}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-royal-950/55 via-royal-950/5 to-transparent" />
                      <span className="absolute left-5 top-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gold-sheen font-display text-lg font-extrabold text-royal-950 shadow-glow">
                        {seg.no}
                      </span>
                      <span className="absolute bottom-5 left-5 text-4xl">{seg.emoji}</span>
                    </div>
                  </Reveal>

                  {/* Text */}
                  <div>
                    <Reveal>
                      <span className="inline-flex items-center gap-2 rounded-full bg-royal-900 px-3 py-1 text-xs font-bold uppercase tracking-wider text-gold-300">
                        Round {seg.no}
                      </span>
                    </Reveal>
                    <Reveal delay={0.05}>
                      <h3 className="mt-4 font-display text-2xl font-bold text-royal-950 sm:text-3xl">
                        {seg.name}
                      </h3>
                    </Reveal>
                    <Reveal delay={0.1}>
                      <p className="mt-3 text-base leading-relaxed text-royal-900/70">
                        {seg.description}
                      </p>
                    </Reveal>
                    <Reveal delay={0.15}>
                      <div className="mt-5 rounded-2xl border border-royal-100 bg-white p-5 shadow-card">
                        <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-royal-900/50">
                          <Icon name="brain" size={15} className="text-gold-500" /> Tests
                        </p>
                        <p className="mt-1.5 text-sm font-semibold text-royal-900">{seg.focus}</p>
                      </div>
                    </Reveal>
                    <Reveal delay={0.2}>
                      <ul className="mt-5 space-y-2.5">
                        {seg.scoring.map((s) => (
                          <li key={s} className="flex items-start gap-3 text-sm text-royal-900/75 sm:text-base">
                            <Icon name="check" size={20} className="mt-0.5 shrink-0 text-gold-500" />
                            <span>{s}</span>
                          </li>
                        ))}
                      </ul>
                    </Reveal>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Scoring System ---------------------------------------------------- */}
      <section className="container-bc py-20 sm:py-24">
        <SectionHeading
          align="center"
          eyebrow="Scoring System"
          title="How the"
          highlight="Points Add Up."
          subtitle="Each segment carries its own scoring. Points accumulate across all three rounds, and the team with the highest total wins the episode."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {segments.map((seg, i) => (
            <Reveal key={seg.slug} delay={i * 0.08}>
              <div className="card flex h-full flex-col p-7 transition hover:-translate-y-1 hover:shadow-lift">
                <div className="flex items-center gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-royal-900 font-display text-base font-extrabold text-gold-300">
                    {seg.no}
                  </span>
                  <div>
                    <p className="text-2xl leading-none">{seg.emoji}</p>
                  </div>
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-royal-950">{seg.name}</h3>
                <ul className="mt-4 flex-1 space-y-3 border-t border-royal-100 pt-4">
                  {seg.scoring.map((s) => (
                    <li key={s} className="flex items-start gap-2.5 text-sm leading-relaxed text-royal-900/70">
                      <Icon name="star" size={16} className="mt-0.5 shrink-0 text-gold-500" />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Accumulation band */}
        <Reveal delay={0.1}>
          <div className="mt-8 grid gap-4 rounded-3xl border border-royal-100 bg-royal-50/60 p-6 sm:grid-cols-2 sm:p-8 lg:grid-cols-4">
            {scoringSummary.map((s) => (
              <div key={s.label} className="flex items-center gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gold-sheen text-royal-950">
                  <Icon name={s.icon} size={22} />
                </span>
                <div>
                  <p className="h-display text-2xl text-royal-900">{s.value}</p>
                  <p className="text-xs leading-snug text-royal-900/60">{s.label}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* 5. Quiz Categories --------------------------------------------------- */}
      <section className="bg-royal-50/60 py-20 sm:py-24">
        <div className="container-bc">
          <SectionHeading
            align="center"
            eyebrow="Quiz Categories"
            title="A Wide World of"
            highlight="Knowledge."
            subtitle="Questions are drawn from a broad academic syllabus, so well-rounded teams have the edge."
          />
          <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {subjects.map((s, i) => (
              <Reveal key={s} delay={i * 0.06}>
                <div className="card group flex h-full items-center gap-4 p-5 transition hover:-translate-y-1 hover:shadow-lift">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-royal-50 text-royal-700 transition group-hover:bg-gold-sheen group-hover:text-royal-950">
                    <Icon name={subjectIcons[i] ?? "book"} size={22} />
                  </span>
                  <span className="font-display text-base font-bold text-royal-950">{s}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Competition Levels — journey -------------------------------------- */}
      <section className="relative overflow-hidden bg-royal-fade py-20 text-white sm:py-24">
        <div className="absolute inset-0 bg-royal-grid bg-[size:46px_46px] opacity-30" />
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-gold-400/15 blur-3xl" />
        <div className="container-bc relative z-10">
          <SectionHeading
            dark
            align="center"
            eyebrow="Competition Levels"
            title="The Road to the"
            highlight="Grand Final."
            subtitle="Every champion travels the same journey — from a school nomination to the national stage."
          />

          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {levels.map((lvl, i) => (
              <Reveal key={lvl.no} delay={i * 0.08}>
                <div className="group relative flex h-full flex-col rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur transition hover:-translate-y-1.5 hover:border-gold-400/40">
                  <div className="flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold-sheen text-royal-950">
                      <Icon name={lvl.icon} size={24} />
                    </span>
                    <span className="font-display text-3xl font-extrabold text-white/15">{lvl.no}</span>
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold text-white">{lvl.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-white/65">{lvl.body}</p>
                  {i < levels.length - 1 && (
                    <span className="mt-4 hidden items-center gap-1 text-xs font-semibold text-gold-300 lg:flex">
                      Advance <Icon name="arrow" size={14} className="transition-transform group-hover:translate-x-1" />
                    </span>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Eligibility & Rules ----------------------------------------------- */}
      <section className="container-bc py-20 sm:py-24">
        <SectionHeading
          align="center"
          eyebrow="Eligibility & Rules"
          title="Fair Play for"
          highlight="Every School."
          subtitle="The same standards apply to all teams, so the competition stays rigorous, transparent and squarely focused on knowledge."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="card h-full p-8 sm:p-10">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-royal-900 text-gold-300">
                <Icon name="check" size={26} />
              </span>
              <h3 className="mt-6 h-display text-2xl text-royal-950">Who Can Enter</h3>
              <ul className="mt-5 space-y-3.5">
                {eligibility.map((e) => (
                  <li key={e} className="flex items-start gap-3 text-sm leading-relaxed text-royal-900/75 sm:text-base">
                    <Icon name="check" size={20} className="mt-0.5 shrink-0 text-gold-500" />
                    <span>{e}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="card h-full p-8 sm:p-10">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gold-sheen text-royal-950">
                <Icon name="shield" size={26} />
              </span>
              <h3 className="mt-6 h-display text-2xl text-royal-950">General Rules</h3>
              <ul className="mt-5 space-y-3.5">
                {rules.map((r) => (
                  <li key={r} className="flex items-start gap-3 text-sm leading-relaxed text-royal-900/75 sm:text-base">
                    <Icon name="shield" size={18} className="mt-0.5 shrink-0 text-royal-500" />
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 8. Behind the Scenes ------------------------------------------------- */}
      <section className="bg-royal-50/60 py-20 sm:py-24">
        <div className="container-bc">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Behind the Scenes"
              title="Inside the"
              highlight="Studio."
              subtitle="Real moments from live Brain Champions recordings — the buzzers, the teams and the tension."
            />
            <Reveal delay={0.1}>
              <CTAButton href="/watch" variant="royal">Watch Episodes</CTAButton>
            </Reveal>
          </div>
          <div className="mt-12">
            <Gallery images={images.liveEvent.slice(9, 18)} />
          </div>
        </div>
      </section>

      {/* 9. FAQ --------------------------------------------------------------- */}
      <section className="container-bc py-20 sm:py-24">
        <SectionHeading
          align="center"
          eyebrow="Quick Answers"
          title="Frequently Asked"
          highlight="Questions."
          subtitle="Everything schools, students and parents ask about taking part in Brain Champions."
        />
        <div className="mx-auto mt-12 max-w-3xl">
          <FAQAccordion items={faqs} />
        </div>
      </section>

      {/* 10. Final CTA -------------------------------------------------------- */}
      <section className="container-bc pb-24">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-royal-900 p-8 text-white sm:p-12 lg:p-16">
          <div className="absolute inset-0 bg-royal-grid bg-[size:40px_40px] opacity-20" />
          <div className="absolute -right-16 -top-16 h-72 w-72 rounded-full bg-gold-400/20 blur-3xl" />
          <div className="relative z-10 max-w-2xl">
            <Eyebrow dark>Ready to Compete?</Eyebrow>
            <h2 className="h-display mt-5 text-3xl sm:text-4xl lg:text-5xl">
              Put Your School on the <span className="text-gradient-gold">National Stage.</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/75 sm:text-lg">
              Now that you know how the show works, the next move is yours. Registration is free —
              nominate your brightest students and start the journey to the Grand Final.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <CTAButton href="/register" variant="gold">Register Your School</CTAButton>
              <CTAButton href="/segments" variant="ghost">Explore the Segments</CTAButton>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
