import type { Metadata } from "next";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import Icon from "@/components/Icon";
import { PageHero, SectionHeading, Pill, CTAButton } from "@/components/ui";
import NewsroomGrid from "@/components/NewsroomGrid";
import ArticleButton from "@/components/ArticleModal";
import { news, images, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Newsroom, Stories, Updates & Press | Brain Champions TV",
  description:
    "The latest news, competition updates, milestones and press from Brain Champions TV, Nigeria's premier academic quiz show celebrating young minds.",
};

const featured = news[0];

export default function NewsroomPage() {
  return (
    <>
      <PageHero
        eyebrow="Newsroom"
        title="Stories, Updates &"
        highlight="Press"
        subtitle="Competition updates, milestones, behind-the-scenes features and official press from Brain Champions TV."
        crumb="Newsroom"
      />

      {/* Featured article */}
      <section className="container-bc py-20 sm:py-24">
        <Reveal>
          <article className="card group grid overflow-hidden lg:grid-cols-2">
            <div className="relative min-h-[260px] overflow-hidden lg:min-h-full">
              <Image
                src={images.liveEvent[featured.img]}
                alt={featured.title}
                fill
                sizes="(max-width:1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-royal-950/40 to-transparent lg:bg-gradient-to-r" />
              <span className="absolute left-5 top-5">
                <Pill tone="gold">Featured</Pill>
              </span>
            </div>

            <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
              <div className="flex flex-wrap items-center gap-3">
                <Pill>{featured.category}</Pill>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-royal-900/50">
                  <Icon name="calendar" size={14} />
                  <time>{featured.date}</time>
                </span>
              </div>
              <h2 className="h-display mt-5 text-2xl text-royal-950 sm:text-3xl lg:text-4xl">
                {featured.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-royal-900/70">{featured.excerpt}</p>
              <div className="mt-7">
                <ArticleButton article={featured} variant="royal">
                  Read Article
                  <Icon name="arrow" size={16} />
                </ArticleButton>
              </div>
            </div>
          </article>
        </Reveal>
      </section>

      {/* Latest stories grid (client, filterable) */}
      <div className="bg-royal-50/60">
        <NewsroomGrid />
      </div>

      {/* Press kit / media enquiries + newsletter */}
      <section className="container-bc py-20 sm:py-24">
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Media enquiries */}
          <Reveal>
            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-[2rem] bg-royal-900 p-8 text-white shadow-lift sm:p-10">
              <div className="absolute inset-0 bg-royal-grid bg-[size:46px_46px] opacity-20" />
              <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-gold-400/20 blur-3xl" />
              <div className="relative z-10">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold-sheen text-royal-950">
                  <Icon name="press" size={24} />
                </span>
                <h3 className="h-display mt-5 text-2xl sm:text-3xl">
                  Media &amp; <span className="text-gradient-gold">Press Enquiries</span>
                </h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-white/70">
                  Journalists and partners can request interviews, high-resolution assets and our
                  official press kit. Our team responds within two business days.
                </p>
              </div>
              <div className="relative z-10 mt-8 flex flex-wrap gap-3">
                <CTAButton href={`mailto:${site.contact.email}`} variant="gold">
                  Email the Press Team
                </CTAButton>
                <CTAButton href="/contact" variant="ghost">
                  Contact Us
                </CTAButton>
              </div>
            </div>
          </Reveal>

          {/* Newsletter signup (static) */}
          <Reveal delay={0.1}>
            <div className="flex h-full flex-col justify-center rounded-[2rem] bg-gold-sheen p-8 text-royal-950 shadow-lift sm:p-10">
              <SectionHeading
                eyebrow="Stay in the Loop"
                title="Get Brain Champions"
                highlight="News First"
              />
              <p className="mt-3 max-w-md text-sm leading-relaxed text-royal-950/75">
                Episode alerts, competition updates and behind-the-scenes stories, straight to your inbox.
              </p>
              <form className="mt-6 flex flex-col gap-3 sm:flex-row">
                <label htmlFor="newsroom-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsroom-email"
                  type="email"
                  required
                  placeholder="Enter your email"
                  className="w-full rounded-full border border-royal-950/15 bg-white/80 px-5 py-3.5 text-sm text-royal-950 outline-none placeholder:text-royal-950/40 focus:border-royal-950/40"
                />
                <button type="submit" className="btn-royal shrink-0 px-7 py-3.5">
                  Subscribe
                </button>
              </form>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
