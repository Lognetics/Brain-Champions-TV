import type { Metadata } from "next";
import Image from "next/image";
import { PageHero, Eyebrow, CTAButton } from "@/components/ui";
import Reveal from "@/components/Reveal";
import Icon from "@/components/Icon";
import LeaderboardTabs from "@/components/LeaderboardTabs";
import { champions, images } from "@/lib/site";

export const metadata: Metadata = {
  title: "Leaderboard | Brain Champions TV",
  description:
    "See who's on top this season — the highest-ranked schools and standout individual champions on Brain Champions, Nigeria's premier academic quiz TV show.",
};

// Standout champions for the Hall of Fame band (local presentation data).
const hallOfFame = [...champions]
  .sort((a, b) => b.points - a.points)
  .slice(0, 3);

export default function LeaderboardPage() {
  return (
    <>
      <PageHero
        eyebrow="Rankings"
        title="The"
        highlight="Leaderboard"
        subtitle="Points won, buzzers beaten, titles claimed — track exactly who's on top this season as schools and champions battle for academic glory."
        crumb="Leaderboard"
      />

      {/* Tabs (client) */}
      <LeaderboardTabs />

      {/* Hall of Fame — celebratory dark band */}
      <section className="relative overflow-hidden bg-royal-fade py-20 text-white sm:py-24">
        <div className="absolute inset-0 bg-royal-grid bg-[size:46px_46px] opacity-30" />
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gold-400/20 blur-3xl" />
        <div className="absolute -left-20 bottom-0 h-64 w-64 rounded-full bg-royal-500/30 blur-3xl" />

        <div className="container-bc relative z-10">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <Reveal>
                <Eyebrow dark>Hall of Fame</Eyebrow>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="h-display mt-4 text-3xl sm:text-4xl lg:text-[2.75rem]">
                  This Season&apos;s <span className="text-gradient-gold">Brightest Stars</span>
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-4 text-base leading-relaxed text-white/70 sm:text-lg">
                  These champions lit up the studio with lightning recall, fearless spelling
                  and razor-sharp problem-solving. Celebrate the minds setting the pace.
                </p>
              </Reveal>
            </div>
            <Reveal delay={0.15}>
              <CTAButton href="/schools" variant="gold">
                Explore Competing Schools
              </CTAButton>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {hallOfFame.map((c, i) => {
              const portrait = images.people[i % images.people.length];
              return (
                <Reveal key={c.name} delay={i * 0.1}>
                  <div className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur transition hover:-translate-y-1.5 hover:border-gold-400/40">
                    <div className="relative aspect-[5/4] overflow-hidden">
                      <Image
                        src={portrait}
                        alt={c.name}
                        fill
                        sizes="(max-width:768px) 100vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-royal-950/90 via-royal-950/25 to-transparent" />
                      <span className="absolute left-4 top-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gold-sheen font-display text-lg font-extrabold text-royal-950">
                        {i + 1}
                      </span>
                      <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-gold-sheen px-3 py-1 text-xs font-semibold text-royal-950">
                        <Icon name="medal" size={14} />
                        {c.points} pts
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="font-display text-xl font-bold text-white">{c.name}</h3>
                      <p className="mt-1 text-sm text-white/60">{c.school}</p>
                      <div className="mt-4 flex items-center gap-2 text-sm font-semibold text-gold-300">
                        <Icon name="star" size={16} />
                        {c.badge}
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
