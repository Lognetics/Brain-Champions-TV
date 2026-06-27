import Image from "next/image";
import Reveal from "@/components/Reveal";
import SponsorMarquee from "@/components/SponsorMarquee";
import SponsorInquiry from "@/components/SponsorInquiry";
import Icon, { IconName } from "@/components/Icon";
import { PageHero, SectionHeading, Eyebrow, CTAButton, Pill } from "@/components/ui";
import { images, site, sponsorImpact, sponsorTiers } from "@/lib/site";

export const metadata = {
  title: "Sponsors & Partners",
  description:
    "Partner with Brain Champions TV to invest in education and reach millions. Explore sponsorship packages, our nationwide impact, and become a champion of brilliance.",
};

// Local copy — benefits of sponsoring (not in lib/site).
const benefits: { icon: IconName; title: string; body: string }[] = [
  {
    icon: "globe",
    title: "National Reach",
    body: "Put your brand in front of over 3 million weekly viewers across all 36 states — on broadcast TV and our growing online platforms.",
  },
  {
    icon: "school",
    title: "Aligned With Education",
    body: "Associate your brand with academic excellence, integrity and the celebration of young Nigerian talent and ambition.",
  },
  {
    icon: "heart",
    title: "Real CSR Impact",
    body: "Fund scholarships, prizes and learning opportunities that change lives, with transparent impact reporting every season.",
  },
  {
    icon: "users",
    title: "Engaged Youth Audience",
    body: "Connect authentically with students, parents and educators — a passionate, fast-growing community that values learning.",
  },
];

export default function SponsorsPage() {
  return (
    <>
      <PageHero
        eyebrow="Partner With Us"
        title="Sponsor"
        highlight="Brilliance"
        subtitle="Invest in education and reach millions. Brain Champions partners power scholarships, prizes and the platform that celebrates Nigeria's brightest young minds nationwide."
        crumb="Sponsors"
      />

      {/* Why Sponsor */}
      <section className="container-bc py-20 sm:py-24">
        <SectionHeading
          align="center"
          eyebrow="Why Sponsor"
          title="Where Your Brand"
          highlight="Meets Purpose."
          subtitle="Sponsoring Brain Champions is more than visibility — it's a meaningful investment in the future of education and the next generation of leaders."
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((b, i) => (
            <Reveal key={b.title} delay={i * 0.08}>
              <div className="card group h-full p-7 transition hover:-translate-y-1 hover:shadow-lift">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-royal-50 text-royal-700 transition group-hover:bg-gold-sheen group-hover:text-royal-950">
                  <Icon name={b.icon} size={26} />
                </span>
                <h3 className="mt-5 font-display text-lg font-bold text-royal-950">{b.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-royal-900/65">{b.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Impact stats band */}
      <section className="relative overflow-hidden bg-royal-fade py-20 text-white sm:py-24">
        <div className="absolute inset-0 bg-royal-grid bg-[size:46px_46px] opacity-30" />
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gold-400/20 blur-3xl" />
        <div className="container-bc relative z-10">
          <SectionHeading
            align="center"
            dark
            eyebrow="The Numbers"
            title="An Audience That"
            highlight="Pays Attention."
            subtitle="Every partnership reaches a nationwide community of students, families and educators who care deeply about education."
          />
          <div className="mt-14 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {sponsorImpact.map((stat, i) => (
              <Reveal key={stat.label} delay={i * 0.08}>
                <div className="flex h-full flex-col items-center justify-center rounded-3xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur sm:p-8">
                  <p className="h-display text-4xl text-gradient-gold sm:text-5xl">{stat.value}</p>
                  <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-white/60 sm:text-sm">
                    {stat.label}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Sponsorship Packages */}
      <section className="container-bc py-20 sm:py-24">
        <SectionHeading
          align="center"
          eyebrow="Sponsorship Packages"
          title="Choose Your Level of"
          highlight="Partnership."
          subtitle="Flexible packages designed to match your goals and budget. Every tier directly supports students and the show."
        />
        <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-3">
          {sponsorTiers.map((tier, i) => (
            <Reveal key={tier.name} delay={i * 0.1}>
              <div
                className={`relative flex h-full flex-col rounded-3xl p-7 transition hover:-translate-y-1 sm:p-8 ${
                  tier.highlight
                    ? "border-2 border-gold-400 bg-white shadow-glow lg:-translate-y-4 lg:hover:-translate-y-5"
                    : "card hover:shadow-lift"
                }`}
              >
                {tier.highlight && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Pill tone="gold">
                      <Icon name="star" size={13} /> Most Popular
                    </Pill>
                  </span>
                )}
                <h3 className="font-display text-xl font-extrabold text-royal-950">{tier.name}</h3>
                <p className="mt-1.5 text-sm font-semibold text-gold-600">{tier.price}</p>
                <ul className="mt-6 flex-1 space-y-3">
                  {tier.perks.map((perk) => (
                    <li key={perk} className="flex items-start gap-3 text-sm text-royal-900/75">
                      <Icon
                        name="check"
                        size={18}
                        className={`mt-0.5 shrink-0 ${tier.highlight ? "text-gold-500" : "text-royal-500"}`}
                      />
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>
                <CTAButton
                  href="#inquiry"
                  variant={tier.highlight ? "gold" : "outline"}
                  className="mt-7 w-full"
                >
                  Become a {tier.name}
                </CTAButton>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Current partners */}
      <section className="bg-royal-50/60 py-20 sm:py-24">
        <div className="container-bc">
          <SectionHeading
            align="center"
            eyebrow="In Good Company"
            title="Our Current"
            highlight="Partners"
            subtitle="We're proud to be supported by organizations that believe in the power of education."
          />
          <div className="mt-12">
            <SponsorMarquee logos={images.sponsors} />
          </div>
          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {images.sponsors.map((logo, i) => (
              <Reveal key={logo} delay={i * 0.05}>
                <div className="flex h-28 items-center justify-center rounded-2xl border border-royal-100 bg-white p-6 shadow-card transition hover:-translate-y-1 hover:shadow-lift">
                  <div className="relative h-full w-full">
                    <Image
                      src={logo}
                      alt="Partner logo"
                      fill
                      sizes="(max-width:640px) 50vw, (max-width:1024px) 33vw, 25vw"
                      className="object-contain"
                    />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="container-bc py-20 sm:py-24">
        <Reveal>
          <figure className="relative overflow-hidden rounded-[2.5rem] bg-royal-900 p-8 text-white shadow-lift sm:p-12 lg:p-16">
            <div className="absolute inset-0 bg-royal-grid bg-[size:40px_40px] opacity-20" />
            <div className="absolute -left-16 -top-16 h-72 w-72 rounded-full bg-gold-400/15 blur-3xl" />
            <div className="relative z-10 grid items-center gap-10 lg:grid-cols-[1fr_auto]">
              <div>
                <Icon name="quote" size={44} className="text-gold-300" />
                <blockquote className="mt-6 font-display text-2xl font-bold leading-snug sm:text-3xl">
                  Partnering with Brain Champions let us put our brand exactly where it belongs —
                  alongside Nigeria&apos;s brightest students. The reach is real, the impact is
                  measurable, and we&apos;re proud of every scholarship it has funded.
                </blockquote>
                <figcaption className="mt-7">
                  <p className="font-semibold text-white">Mrs. Adunni Bello</p>
                  <p className="text-sm text-white/60">Head of Brand &amp; CSR, Foundational Partner</p>
                </figcaption>
              </div>
              <div className="relative mx-auto h-40 w-40 shrink-0 overflow-hidden rounded-3xl border-4 border-white/10 shadow-lift sm:h-48 sm:w-48 lg:h-56 lg:w-56">
                <Image
                  src={images.people[2]}
                  alt="Mrs. Adunni Bello"
                  fill
                  sizes="(max-width:640px) 160px, 224px"
                  className="object-cover"
                />
              </div>
            </div>
          </figure>
        </Reveal>
      </section>

      {/* Inquiry form */}
      <section id="inquiry" className="bg-royal-50/60 py-20 sm:py-24">
        <div className="container-bc">
          <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="lg:sticky lg:top-28">
              <SectionHeading
                eyebrow="Get Started"
                title="Become a"
                highlight="Sponsor"
                subtitle="Tell us a little about your organization and goals. Our partnerships team will get back to you with a tailored proposal."
              />
              <Reveal delay={0.15}>
                <div className="mt-7 space-y-3">
                  <a
                    href={`mailto:${site.contact.email}`}
                    className="flex items-center gap-3 rounded-2xl border border-royal-100 bg-white p-4 text-royal-700 shadow-card transition hover:-translate-y-0.5 hover:text-royal-900"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-royal-50">
                      <Icon name="mail" size={18} />
                    </span>
                    <span className="text-sm font-semibold">{site.contact.email}</span>
                  </a>
                  <a
                    href={`tel:${site.contact.phone.replace(/\s+/g, "")}`}
                    className="flex items-center gap-3 rounded-2xl border border-royal-100 bg-white p-4 text-royal-700 shadow-card transition hover:-translate-y-0.5 hover:text-royal-900"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-royal-50">
                      <Icon name="phone" size={18} />
                    </span>
                    <span className="text-sm font-semibold">{site.contact.phone}</span>
                  </a>
                </div>
              </Reveal>
            </div>
            <Reveal delay={0.1}>
              <SponsorInquiry />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
