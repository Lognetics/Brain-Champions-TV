"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Icon from "@/components/Icon";
import { site, sponsorTiers } from "@/lib/site";

const fieldClass =
  "w-full rounded-2xl border border-royal-100 bg-white px-4 py-3.5 text-sm text-royal-950 outline-none transition placeholder:text-royal-900/35 focus:border-royal-400 focus:ring-4 focus:ring-royal-100";

export default function SponsorInquiry() {
  const reduce = useReducedMotion();
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="relative overflow-hidden rounded-[2rem] border border-royal-100 bg-white p-6 shadow-card sm:p-8 lg:p-10">
      <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-gold-200/30 blur-3xl" />
      <AnimatePresence mode="wait" initial={false}>
        {submitted ? (
          <motion.div
            key="success"
            initial={reduce ? false : { opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex flex-col items-center py-8 text-center"
          >
            <motion.span
              initial={reduce ? false : { scale: 0, rotate: -20 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.1, type: "spring", stiffness: 200, damping: 14 }}
              className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gold-sheen text-royal-950 shadow-glow"
            >
              <Icon name="check" size={32} />
            </motion.span>
            <h3 className="mt-6 font-display text-2xl font-extrabold text-royal-950">
              Thank you for your interest!
            </h3>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-royal-900/65">
              Your sponsorship inquiry has been received. Our partnerships team will reach out
              shortly. For anything urgent, email us directly at{" "}
              <a
                href={`mailto:${site.contact.email}`}
                className="font-semibold text-royal-700 underline-offset-2 hover:underline"
              >
                {site.contact.email}
              </a>
              .
            </p>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="btn-outline mt-7"
            >
              Submit another inquiry
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.4 }}
            onSubmit={handleSubmit}
            className="relative z-10 grid gap-5 sm:grid-cols-2"
          >
            <div className="flex flex-col gap-2">
              <label htmlFor="sponsor-name" className="text-sm font-semibold text-royal-900">
                Full name
              </label>
              <input
                id="sponsor-name"
                name="name"
                type="text"
                required
                autoComplete="name"
                placeholder="Your name"
                className={fieldClass}
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="sponsor-org" className="text-sm font-semibold text-royal-900">
                Organization
              </label>
              <input
                id="sponsor-org"
                name="organization"
                type="text"
                required
                autoComplete="organization"
                placeholder="Company or brand"
                className={fieldClass}
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="sponsor-email" className="text-sm font-semibold text-royal-900">
                Email address
              </label>
              <input
                id="sponsor-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="you@company.com"
                className={fieldClass}
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="sponsor-package" className="text-sm font-semibold text-royal-900">
                Package of interest
              </label>
              <select
                id="sponsor-package"
                name="package"
                required
                defaultValue=""
                className={`${fieldClass} appearance-none bg-[length:18px] bg-[right_1rem_center] bg-no-repeat pr-10`}
              >
                <option value="" disabled>
                  Select a package
                </option>
                {sponsorTiers.map((tier) => (
                  <option key={tier.name} value={tier.name}>
                    {tier.name}
                  </option>
                ))}
                <option value="Custom">Custom / Not sure yet</option>
              </select>
            </div>

            <div className="flex flex-col gap-2 sm:col-span-2">
              <label htmlFor="sponsor-message" className="text-sm font-semibold text-royal-900">
                Message
              </label>
              <textarea
                id="sponsor-message"
                name="message"
                rows={4}
                required
                placeholder="Tell us about your goals and how you'd like to partner with Brain Champions."
                className={`${fieldClass} resize-none`}
              />
            </div>

            <div className="flex flex-col items-start gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
              <p className="flex items-center gap-2 text-xs text-royal-900/55">
                <Icon name="shield" size={16} className="text-gold-500" />
                We&apos;ll only use your details to discuss this partnership.
              </p>
              <button type="submit" className="btn-gold w-full px-8 py-3.5 sm:w-auto">
                Send Inquiry
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
