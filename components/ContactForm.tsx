"use client";

import { AnimatePresence, motion } from "framer-motion";
import { FormEvent, useState } from "react";
import Icon from "@/components/Icon";

const subjectOptions = [
  "General",
  "School Registration",
  "Media",
  "Sponsorship",
  "Other",
] as const;

const fieldClass =
  "w-full rounded-xl border border-royal-100 bg-white px-4 py-3 text-sm text-royal-950 outline-none transition placeholder:text-royal-900/35 focus:border-gold-400 focus:ring-2 focus:ring-gold-400/40";

const labelClass = "mb-1.5 block text-sm font-semibold text-royal-900";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState<(typeof subjectOptions)[number]>("General");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
  }

  function reset() {
    setName("");
    setEmail("");
    setSubject("General");
    setMessage("");
    setSent(false);
  }

  return (
    <div className="card relative h-full overflow-hidden p-6 sm:p-8">
      <AnimatePresence mode="wait">
        {sent ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex h-full flex-col items-center justify-center py-10 text-center"
          >
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.15, type: "spring", stiffness: 220, damping: 16 }}
              className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gold-sheen text-royal-950 shadow-glow"
            >
              <Icon name="check" size={32} />
            </motion.span>
            <h3 className="mt-6 font-display text-2xl font-extrabold text-royal-950">
              Message Sent!
            </h3>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-royal-900/65">
              Thank you{name ? `, ${name.split(" ")[0]}` : ""}. Our team has received your
              message and will get back to you shortly.
            </p>
            <button
              type="button"
              onClick={reset}
              className="btn-outline mt-7"
            >
              Send Another Message
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onSubmit={handleSubmit}
            className="flex h-full flex-col"
            noValidate
          >
            <h3 className="font-display text-xl font-bold text-royal-950 sm:text-2xl">
              Send Us a Message
            </h3>
            <p className="mt-1.5 text-sm text-royal-900/60">
              Fill in the form below and we&apos;ll respond as soon as we can.
            </p>

            <div className="mt-6 grid gap-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="cf-name" className={labelClass}>
                    Full Name
                  </label>
                  <input
                    id="cf-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className={fieldClass}
                  />
                </div>
                <div>
                  <label htmlFor="cf-email" className={labelClass}>
                    Email Address
                  </label>
                  <input
                    id="cf-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className={fieldClass}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="cf-subject" className={labelClass}>
                  Subject
                </label>
                <select
                  id="cf-subject"
                  name="subject"
                  value={subject}
                  onChange={(e) =>
                    setSubject(e.target.value as (typeof subjectOptions)[number])
                  }
                  className={`${fieldClass} appearance-none bg-[length:1.1rem] pr-10`}
                >
                  {subjectOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="cf-message" className={labelClass}>
                  Message
                </label>
                <textarea
                  id="cf-message"
                  name="message"
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="How can we help you?"
                  className={`${fieldClass} resize-none`}
                />
              </div>
            </div>

            <button type="submit" className="btn-royal mt-6 w-full py-3.5">
              <span className="inline-flex items-center gap-2">
                Send Message <Icon name="arrow" size={18} />
              </span>
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
