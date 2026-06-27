import Reveal from "@/components/Reveal";
import FAQAccordion from "@/components/FAQAccordion";
import Icon, { IconName } from "@/components/Icon";
import { PageHero, SectionHeading, CTAButton, Eyebrow, Pill } from "@/components/ui";
import { faqs, registerTracks, site } from "@/lib/site";
import RegisterForm from "@/components/RegisterForm";

export const metadata = {
  title: "Register",
  description:
    "Register for Brain Champions TV — Nigeria's premier academic quiz show. Participation is absolutely free for all selected schools and students. Schools, students, coaches, volunteers and sponsors welcome.",
};

// Local "What happens next" process (page-specific content)
const steps: { no: string; icon: IconName; title: string; body: string }[] = [
  {
    no: "01",
    icon: "press",
    title: "Submit",
    body: "Choose your track and fill in the form. It takes a couple of minutes and costs nothing.",
  },
  {
    no: "02",
    icon: "search",
    title: "Review",
    body: "Our team reviews every registration and confirms eligibility for the upcoming season.",
  },
  {
    no: "03",
    icon: "trophy",
    title: "Selection",
    body: "Selected schools and contestants are contacted with next steps, dates and team details.",
  },
];

export default function RegisterPage() {
  return (
    <>
      <PageHero
        eyebrow="Join the Competition"
        title="Register for"
        highlight="Brain Champions"
        subtitle="Participation is absolutely free for all selected schools and students."
        crumb="Register"
      />

      {/* Tracks */}
      <section className="container-bc py-20 sm:py-24">
        <SectionHeading
          align="center"
          eyebrow="Ways to Take Part"
          title="Pick the Path"
          highlight="That Fits You"
          subtitle="Whether you run a school, study in one, coach a team, want to volunteer or sponsor the platform — there's a place for you."
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {registerTracks.map((track, i) => (
            <Reveal key={track.slug} delay={i * 0.07}>
              <div className="card group flex h-full flex-col p-7 transition hover:-translate-y-1 hover:shadow-lift">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-royal-50 text-royal-700 transition group-hover:bg-gold-sheen group-hover:text-royal-950">
                  <Icon name={track.icon as IconName} size={26} />
                </span>
                <h3 className="mt-5 font-display text-lg font-bold text-royal-950">{track.title}</h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-royal-900/65">{track.blurb}</p>
                <a
                  href="#form"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-royal-700 transition hover:text-royal-900"
                >
                  {track.cta}
                  <Icon name="arrow" size={16} className="transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Form */}
      <section id="form" className="scroll-mt-24 bg-royal-50/60 py-20 sm:py-24">
        <div className="container-bc">
          <div className="mx-auto max-w-3xl">
            <Reveal>
              <RegisterForm />
            </Reveal>
          </div>
        </div>
      </section>

      {/* What happens next */}
      <section className="container-bc py-20 sm:py-24">
        <SectionHeading
          align="center"
          eyebrow="The Process"
          title="What Happens"
          highlight="Next"
          subtitle="Three simple steps from your registration to the Brain Champions stage."
        />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {steps.map((step, i) => (
            <Reveal key={step.no} delay={i * 0.1}>
              <div className="card relative h-full overflow-hidden p-7">
                <span className="h-display absolute right-5 top-3 text-6xl text-royal-50">{step.no}</span>
                <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gold-sheen text-royal-950">
                  <Icon name={step.icon} size={26} />
                </span>
                <h3 className="relative mt-5 font-display text-lg font-bold text-royal-950">{step.title}</h3>
                <p className="relative mt-2.5 text-sm leading-relaxed text-royal-900/65">{step.body}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Contact fallback */}
        <Reveal delay={0.15}>
          <div className="mt-10 overflow-hidden rounded-3xl border border-royal-100 bg-white p-7 shadow-card sm:p-9">
            <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
              <div>
                <Pill tone="gold">Prefer email?</Pill>
                <h3 className="mt-3 font-display text-xl font-bold text-royal-950">
                  Reach the registration team directly
                </h3>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-royal-900/65">
                  Schools can also register or ask questions by emailing our team. We&apos;ll send through
                  details, requirements and next steps.
                </p>
                <a
                  href={`mailto:${site.contact.register}`}
                  className="mt-4 inline-flex items-center gap-2 font-semibold text-royal-700 hover:text-royal-900"
                >
                  <Icon name="mail" size={18} /> {site.contact.register}
                </a>
                <a
                  href={`tel:${site.contact.phone.replace(/\s+/g, "")}`}
                  className="mt-2 flex items-center gap-2 text-sm text-royal-900/65 hover:text-royal-900"
                >
                  <Icon name="phone" size={16} /> {site.contact.phone}
                </a>
              </div>
              <CTAButton href="/contact" variant="royal">Contact Us</CTAButton>
            </div>
          </div>
        </Reveal>
      </section>

      {/* FAQ */}
      <section className="bg-royal-50/60 py-20 sm:py-24">
        <div className="container-bc">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <SectionHeading
                eyebrow="Quick Answers"
                title="Registration"
                highlight="Questions"
                subtitle="Everything you need to know before signing up for Brain Champions."
              />
              <Reveal delay={0.15}>
                <div className="mt-7 rounded-3xl border border-royal-100 bg-white p-6 shadow-card">
                  <Eyebrow>Free to Enter</Eyebrow>
                  <p className="mt-3 text-sm leading-relaxed text-royal-900/70">
                    Participation in Brain Champions is absolutely free for all selected schools and students.
                  </p>
                  <CTAButton href="#form" variant="outline" className="mt-5 w-full">
                    Register Now
                  </CTAButton>
                </div>
              </Reveal>
            </div>
            <div className="pt-2">
              <FAQAccordion items={faqs} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
