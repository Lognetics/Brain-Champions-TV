import type { Metadata } from "next";
import { PageHero, Eyebrow, CTAButton } from "@/components/ui";
import Reveal from "@/components/Reveal";
import Counter from "@/components/Counter";
import Icon from "@/components/Icon";
import SchoolsExplorer from "@/components/SchoolsExplorer";
import { stats, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Participating Schools | Brain Champions TV",
  description:
    "Meet the secondary schools competing on the national stage of Brain Champions — Nigeria's premier academic quiz TV show. Search, filter and explore every team.",
};

export default function SchoolsPage() {
  return (
    <>
      <PageHero
        eyebrow="Participating Schools"
        title="Schools on the"
        highlight="National Stage"
        subtitle="From Lagos to Yola, the brightest secondary schools across Nigeria compete in trivia, spelling and problem-solving for academic glory."
        crumb="Schools"
      />

      {/* Stats band */}
      <section className="relative overflow-hidden bg-royal-fade py-20 text-white sm:py-24">
        <div className="absolute inset-0 bg-royal-grid bg-[size:46px_46px] opacity-30" />
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gold-400/20 blur-3xl" />
        <div className="container-bc relative z-10">
          <div className="max-w-2xl">
            <Reveal>
              <Eyebrow dark>By the Numbers</Eyebrow>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="h-display mt-4 text-3xl sm:text-4xl lg:text-[2.75rem]">
                A Nationwide Battle of{" "}
                <span className="text-gradient-gold">Brilliant Minds</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-4 text-base leading-relaxed text-white/70 sm:text-lg">
                Hundreds of schools across every state are putting their sharpest students
                forward. Here&apos;s the reach of the competition so far.
              </p>
            </Reveal>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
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

      {/* Explorer (client) */}
      <SchoolsExplorer />

      {/* Register CTA */}
      <section className="container-bc pb-20 sm:pb-24">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-gold-sheen p-8 text-royal-950 shadow-glow sm:p-12 lg:p-16">
          <div className="absolute -right-16 -top-16 h-72 w-72 rounded-full bg-white/30 blur-3xl" />
          <div className="relative z-10 grid items-center gap-10 lg:grid-cols-[1.3fr_1fr]">
            <div>
              <Eyebrow>Join the Competition</Eyebrow>
              <h2 className="h-display mt-5 text-3xl sm:text-4xl lg:text-5xl">
                Register Your School
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-royal-950/75">
                Participation in Brain Champions is{" "}
                <span className="font-bold">absolutely free</span>. Nominate your school&apos;s
                brightest students and put them on the national stage alongside the country&apos;s
                top academic talent.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <CTAButton href="/register" variant="royal">
                  Register Your School
                </CTAButton>
                <CTAButton href="/contact" variant="outline">
                  Talk to Our Team
                </CTAButton>
              </div>
            </div>

            <ul className="grid gap-3">
              {[
                "Free participation for all selected schools",
                "National TV exposure for your students",
                "Trophies, certificates & scholarship opportunities",
              ].map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 rounded-2xl bg-royal-950/5 p-4 text-sm font-medium text-royal-950/85"
                >
                  <Icon name="check" size={20} className="mt-0.5 shrink-0 text-royal-800" />
                  <span>{point}</span>
                </li>
              ))}
              <li className="mt-1 flex items-center gap-2 px-1 text-sm font-semibold text-royal-950/70">
                <Icon name="mail" size={16} />
                <a href={`mailto:${site.contact.register}`} className="hover:underline">
                  {site.contact.register}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
