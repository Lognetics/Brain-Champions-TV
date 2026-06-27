import type { Metadata } from "next";
import { PageHero, SectionHeading, Eyebrow } from "@/components/ui";
import Reveal from "@/components/Reveal";
import Countdown from "@/components/Countdown";
import Icon from "@/components/Icon";
import VotePlatform from "@/components/VotePlatform";
import { vote } from "@/lib/site";

export const metadata: Metadata = {
  title: "Vote for Your Favorite School | Brain Champions TV",
  description: vote.prize,
};

const stepIcons = ["search", "vote", "check"] as const;

export default function VotePage() {
  return (
    <>
      <PageHero
        eyebrow="People's Choice"
        title="Vote for Your Favorite"
        highlight="School!"
        subtitle={vote.prize}
        crumb="Vote"
      />

      {/* How It Works */}
      <section className="container-bc py-20 sm:py-24">
        <SectionHeading
          eyebrow="People's Choice Bonus"
          title="How It"
          highlight="Works"
          subtitle={vote.intro}
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {vote.how.map((point, i) => (
            <Reveal key={point} delay={i * 0.08}>
              <div className="card group h-full p-7 transition hover:-translate-y-1 hover:shadow-lift">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-royal-50 font-display text-xl font-extrabold text-royal-700 transition group-hover:bg-gold-sheen group-hover:text-royal-950">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="mt-5 text-base leading-relaxed text-royal-900/75">{point}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Voting is FREE and Easy */}
      <section className="bg-royal-50/60 py-20 sm:py-24">
        <div className="container-bc">
          <SectionHeading
            align="center"
            eyebrow="Three Simple Steps"
            title="Voting is FREE and"
            highlight="Easy"
            subtitle="No sign-up, no fees. Show your support in seconds and help your favorite school climb the leaderboard."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-3">
            {vote.steps.map((step, i) => (
              <Reveal key={step} delay={i * 0.1}>
                <div className="relative flex h-full flex-col items-center rounded-3xl border border-royal-100 bg-white p-8 text-center shadow-card transition hover:-translate-y-1 hover:shadow-lift">
                  <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gold-sheen text-royal-950 shadow-glow">
                    <Icon name={stepIcons[i] ?? "vote"} size={30} />
                  </span>
                  <span className="mt-5 text-xs font-semibold uppercase tracking-[0.2em] text-royal-900/45">
                    Step {i + 1}
                  </span>
                  <p className="mt-2 font-display text-lg font-bold text-royal-950">{step}</p>
                  {i < vote.steps.length - 1 && (
                    <span className="absolute -right-3 top-1/2 hidden -translate-y-1/2 text-gold-400 sm:block">
                      <Icon name="arrow" size={24} />
                    </span>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Spotlight gold band */}
      <section className="container-bc py-20 sm:py-24">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-gold-sheen p-8 text-royal-950 shadow-glow sm:p-12 lg:p-16">
          <div className="absolute -right-16 -top-16 h-72 w-72 rounded-full bg-white/30 blur-3xl" />
          <div className="absolute -left-12 -bottom-12 h-56 w-56 rounded-full bg-royal-500/10 blur-3xl" />
          <div className="relative z-10 grid items-center gap-10 lg:grid-cols-[1.25fr_1fr]">
            <div>
              <Eyebrow>Fan Favorite Spotlight</Eyebrow>
              <h2 className="h-display mt-5 text-3xl sm:text-4xl lg:text-5xl">
                <span className="flex items-center gap-3">
                  <Icon name="star" size={36} className="text-royal-900" />
                  Get Your School Featured
                </span>
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-royal-950/80">
                {vote.spotlight}
              </p>
            </div>
            <div className="rounded-3xl bg-royal-950/5 p-6 backdrop-blur sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-royal-950/60">
                Current voting cycle closes in
              </p>
              <div className="mt-5">
                <Countdown light />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Live voting platform (client) */}
      <VotePlatform />
    </>
  );
}
