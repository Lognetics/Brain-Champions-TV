import type { Metadata } from "next";
import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";
import { PageHero, Eyebrow, CTAButton } from "@/components/ui";
import WatchExplorer from "@/components/WatchExplorer";

export const metadata: Metadata = {
  title: "Watch — Brain Champions TV",
  description:
    "Stream Brain Champions live every Saturday at 7PM on the AIT Network, or relive every rapid-fire moment from the full episode archive.",
};

const schedule = [
  { icon: "calendar" as const, label: "Every Saturday", value: "7:00 PM WAT" },
  { icon: "live" as const, label: "Broadcast", value: "AIT Network" },
  { icon: "globe" as const, label: "Also Streaming", value: "Online & Social" },
];

export default function WatchPage() {
  return (
    <>
      <PageHero
        eyebrow="Watch"
        title="Stream Every"
        highlight="Episode"
        subtitle="Catch Brain Champions live, or relive every rapid-fire moment from the archive."
        crumb="Watch"
      />

      <WatchExplorer />

      {/* Broadcast schedule + notify CTA */}
      <section className="container-bc pb-20 sm:pb-24">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-royal-900 p-8 text-white sm:p-12 lg:p-16">
          <div className="absolute inset-0 bg-royal-grid bg-[size:40px_40px] opacity-20" />
          <div className="absolute -right-16 -top-16 h-72 w-72 rounded-full bg-gold-400/20 blur-3xl" />
          <div className="relative z-10 grid items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <Eyebrow dark>Broadcast Schedule</Eyebrow>
              <h2 className="h-display mt-5 text-3xl sm:text-4xl lg:text-5xl">
                Never Miss a <span className="text-gradient-gold">Live Show</span>
              </h2>
              <p className="mt-4 max-w-xl text-white/75">
                Brain Champions airs live every Saturday at 7PM on the AIT Network. Set a reminder
                and we&apos;ll let you know the moment the buzzers go live.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {schedule.map((s, i) => (
                  <Reveal key={s.label} delay={i * 0.08}>
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">
                      <Icon name={s.icon} size={24} className="text-gold-300" />
                      <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-white/55">
                        {s.label}
                      </p>
                      <p className="mt-1 font-display text-lg font-bold">{s.value}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            <Reveal delay={0.1}>
              <div className="rounded-3xl bg-gold-sheen p-7 text-royal-950 shadow-glow sm:p-8">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-royal-950/10">
                  <Icon name="bell" size={24} />
                </span>
                <h3 className="mt-5 font-display text-xl font-extrabold">Get Episode Alerts</h3>
                <p className="mt-2 text-sm text-royal-950/75">
                  Subscribe for live reminders, new replays and behind-the-scenes drops.
                </p>
                <form className="mt-6 flex flex-col gap-3">
                  <label htmlFor="watch-notify-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="watch-notify-email"
                    type="email"
                    required
                    placeholder="Enter your email"
                    className="w-full rounded-full border border-royal-950/15 bg-white/85 px-5 py-3.5 text-sm text-royal-950 outline-none placeholder:text-royal-950/40 focus:border-royal-950/40"
                  />
                  <button type="submit" className="btn-royal w-full px-7 py-3.5">
                    Notify Me
                  </button>
                </form>
                <div className="mt-5 flex flex-wrap gap-3">
                  <CTAButton href="/the-show" variant="outline" className="!text-royal-950 !border-royal-950/20">
                    How the Show Works
                  </CTAButton>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
