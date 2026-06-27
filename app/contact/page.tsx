import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import FAQAccordion from "@/components/FAQAccordion";
import ContactForm from "@/components/ContactForm";
import Icon, { IconName } from "@/components/Icon";
import { PageHero, SectionHeading } from "@/components/ui";
import { faqs, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact | Brain Champions TV",
  description:
    "Get in touch with the Brain Champions TV team — for general enquiries, school registration, media & press, and sponsorship opportunities.",
};

const infoCards: {
  icon: IconName;
  label: string;
  value: string;
  href?: string;
  hint: string;
}[] = [
  {
    icon: "phone",
    label: "Call Us",
    value: site.contact.phone,
    href: `tel:${site.contact.phone.replace(/\s+/g, "")}`,
    hint: "Mon – Fri, 9am – 5pm",
  },
  {
    icon: "mail",
    label: "Email Us",
    value: site.contact.email,
    href: `mailto:${site.contact.email}`,
    hint: "General enquiries",
  },
  {
    icon: "school",
    label: "School Registration",
    value: site.contact.register,
    href: `mailto:${site.contact.register}`,
    hint: "Register your school — it's free",
  },
  {
    icon: "pin",
    label: "Visit Us",
    value: site.contact.address,
    hint: "Studios & production",
  },
];

const departments: {
  icon: IconName;
  title: string;
  contact: string;
  href: string;
  blurb: string;
}[] = [
  {
    icon: "users",
    title: "General Enquiries",
    contact: site.contact.email,
    href: `mailto:${site.contact.email}`,
    blurb: "Questions about the show, episodes, or how things work.",
  },
  {
    icon: "school",
    title: "School Registration",
    contact: site.contact.register,
    href: `mailto:${site.contact.register}`,
    blurb: "Nominate your school's brightest students. Always free to enter.",
  },
  {
    icon: "press",
    title: "Media & Press",
    contact: site.contact.email,
    href: `mailto:${site.contact.email}`,
    blurb: "Interviews, media kits and coverage of Brain Champions.",
  },
  {
    icon: "handshake",
    title: "Sponsorship",
    contact: site.contact.email,
    href: `mailto:${site.contact.email}`,
    blurb: "Partner with us to power scholarships, prizes and the platform.",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Get in Touch"
        title="Contact Our"
        highlight="Education Experts"
        subtitle="Get in touch with us today — we'd love to hear from you."
        crumb="Contact"
      />

      {/* Form + info */}
      <section className="container-bc py-20 sm:py-24">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <ContactForm />
          </Reveal>

          <div className="flex flex-col gap-5">
            {infoCards.map((c, i) => {
              const inner = (
                <>
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-royal-50 text-royal-700 transition group-hover:bg-gold-sheen group-hover:text-royal-950">
                    <Icon name={c.icon} size={22} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-royal-900/45">
                      {c.label}
                    </p>
                    <p className="mt-0.5 break-words font-display text-base font-bold text-royal-950">
                      {c.value}
                    </p>
                    <p className="mt-0.5 text-xs text-royal-900/55">{c.hint}</p>
                  </div>
                </>
              );
              return (
                <Reveal key={c.label} delay={i * 0.07}>
                  {c.href ? (
                    <a
                      href={c.href}
                      className="card group flex items-start gap-4 p-5 transition hover:-translate-y-0.5 hover:shadow-lift"
                    >
                      {inner}
                    </a>
                  ) : (
                    <div className="card group flex items-start gap-4 p-5">{inner}</div>
                  )}
                </Reveal>
              );
            })}

            <Reveal delay={0.3}>
              <div className="card p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-royal-900/45">
                  Follow Brain Champions
                </p>
                <div className="mt-3 flex flex-wrap gap-3">
                  {site.socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      aria-label={s.label}
                      className="flex h-11 w-11 items-center justify-center rounded-xl border border-royal-100 text-royal-700 transition hover:-translate-y-0.5 hover:border-gold-400 hover:bg-gold-sheen hover:text-royal-950"
                    >
                      <Icon name={s.icon as IconName} size={20} />
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Departments */}
      <section className="bg-royal-50/60 py-20 sm:py-24">
        <div className="container-bc">
          <SectionHeading
            align="center"
            eyebrow="Who to Reach"
            title="Departments &"
            highlight="Direct Lines"
            subtitle="Reach the right team faster. Pick the department that matches your enquiry."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {departments.map((d, i) => (
              <Reveal key={d.title} delay={i * 0.08}>
                <div className="card group flex h-full flex-col p-6 transition hover:-translate-y-1 hover:shadow-lift">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-royal-50 text-royal-700 transition group-hover:bg-gold-sheen group-hover:text-royal-950">
                    <Icon name={d.icon} size={22} />
                  </span>
                  <h3 className="mt-4 font-display text-base font-bold text-royal-950">
                    {d.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-royal-900/60">
                    {d.blurb}
                  </p>
                  <a
                    href={d.href}
                    className="mt-4 flex items-center gap-2 break-all text-sm font-semibold text-royal-700 transition hover:text-royal-900"
                  >
                    <Icon name="mail" size={16} className="shrink-0" />
                    {d.contact}
                  </a>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="container-bc py-20 sm:py-24">
        <SectionHeading
          eyebrow="Find Us"
          title="Visit the"
          highlight="Studios"
          subtitle={`${site.producer} — where the action happens.`}
        />
        <Reveal delay={0.1}>
          <div className="mt-10 overflow-hidden rounded-3xl border border-royal-100 shadow-card">
            <iframe
              src="https://www.google.com/maps?q=AIT%20Abuja&output=embed"
              title="Map"
              loading="lazy"
              className="h-[400px] w-full border-0"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </Reveal>
      </section>

      {/* FAQ */}
      <section className="bg-royal-50/60 py-20 sm:py-24">
        <div className="container-bc">
          <SectionHeading
            align="center"
            eyebrow="Quick Answers"
            title="Frequently Asked"
            highlight="Questions"
            subtitle="Still have a question? Send us a message above and our team will be glad to help."
          />
          <div className="mx-auto mt-12 max-w-3xl">
            <FAQAccordion items={faqs} />
          </div>
        </div>
      </section>
    </>
  );
}
