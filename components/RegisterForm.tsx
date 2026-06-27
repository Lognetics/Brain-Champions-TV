"use client";

import { useState, FormEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Icon, { IconName } from "@/components/Icon";
import { site, subjects } from "@/lib/site";

// --- Registrant types -------------------------------------------------------
type TrackKey = "school" | "student" | "teacher" | "volunteer" | "sponsor";

const tracks: { key: TrackKey; label: string; icon: IconName }[] = [
  { key: "school", label: "School", icon: "school" },
  { key: "student", label: "Student", icon: "user" },
  { key: "teacher", label: "Teacher / Coach", icon: "mentor" },
  { key: "volunteer", label: "Volunteer", icon: "hands" },
  { key: "sponsor", label: "Sponsor", icon: "handshake" },
];

// Nigerian states for the state selector
const nigerianStates = [
  "Abia", "Adamawa", "Akwa Ibom", "Anambra", "Bauchi", "Bayelsa", "Benue",
  "Borno", "Cross River", "Delta", "Ebonyi", "Edo", "Ekiti", "Enugu",
  "FCT - Abuja", "Gombe", "Imo", "Jigawa", "Kaduna", "Kano", "Katsina",
  "Kebbi", "Kogi", "Kwara", "Lagos", "Nasarawa", "Niger", "Ogun", "Ondo",
  "Osun", "Oyo", "Plateau", "Rivers", "Sokoto", "Taraba", "Yobe", "Zamfara",
];

type FormState = {
  fullName: string;
  email: string;
  phone: string;
  state: string;
  // school
  schoolName: string;
  numStudents: string;
  principalName: string;
  // student
  classGrade: string;
  strengths: string[];
  message: string;
};

const emptyForm: FormState = {
  fullName: "",
  email: "",
  phone: "",
  state: "",
  schoolName: "",
  numStudents: "",
  principalName: "",
  classGrade: "",
  strengths: [],
  message: "",
};

const trackDescriptions: Record<TrackKey, string> = {
  school: "Enrol your school and nominate your brightest students for the national competition.",
  student: "Tell your school you're ready to represent and show us your academic strengths.",
  teacher: "Lead and mentor a school team through training, strategy and the road to the finals.",
  volunteer: "Support recordings, logistics and outreach across the country.",
  sponsor: "Invest in education, reach millions, and power scholarships and prizes.",
};

const inputClass =
  "w-full rounded-xl border border-royal-100 bg-white px-4 py-3 text-sm text-royal-950 outline-none transition placeholder:text-royal-900/35 focus:border-gold-400 focus:ring-2 focus:ring-gold-400/40";

const labelClass = "block text-xs font-semibold uppercase tracking-wide text-royal-900/60";

export default function RegisterForm() {
  const reduce = useReducedMotion();
  const [track, setTrack] = useState<TrackKey>("school");
  const [form, setForm] = useState<FormState>(emptyForm);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) =>
    setForm((f) => ({ ...f, [key]: value }));

  const toggleStrength = (subject: string) =>
    setForm((f) => ({
      ...f,
      strengths: f.strengths.includes(subject)
        ? f.strengths.filter((s) => s !== subject)
        : [...f.strengths, subject],
    }));

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Minimal validation beyond native required attributes
    if (!form.fullName.trim() || !form.email.trim() || !form.phone.trim() || !form.state) {
      setError("Please complete your name, email, phone and state.");
      return;
    }
    if (track === "school" && !form.schoolName.trim()) {
      setError("Please enter your school name.");
      return;
    }
    if (track === "student" && !form.schoolName.trim()) {
      setError("Please enter your school name.");
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  const reset = () => {
    setForm(emptyForm);
    setSubmitted(false);
    setError(null);
  };

  return (
    <div className="overflow-hidden rounded-3xl border border-royal-100 bg-white shadow-card">
      {/* Header band */}
      <div className="relative overflow-hidden bg-royal-fade px-6 py-8 text-white sm:px-10 sm:py-10">
        <div className="absolute inset-0 bg-royal-grid bg-[size:46px_46px] opacity-25" />
        <div className="relative z-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-300">
            Registration Form
          </p>
          <h3 className="h-display mt-2 text-2xl sm:text-3xl">
            Tell us who you <span className="text-gradient-gold">are</span>
          </h3>
          <p className="mt-2 max-w-xl text-sm text-white/70">
            Choose how you&apos;d like to take part. Participation is completely free.
          </p>
        </div>
      </div>

      <div className="p-6 sm:p-10">
        <AnimatePresence mode="wait" initial={false}>
          {submitted ? (
            <motion.div
              key="success"
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -12 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center py-10 text-center"
              role="status"
              aria-live="polite"
            >
              <motion.span
                initial={reduce ? false : { scale: 0, rotate: -30 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 220, damping: 16, delay: 0.1 }}
                className="flex h-20 w-20 items-center justify-center rounded-full bg-gold-sheen text-royal-950 shadow-glow"
              >
                <motion.span
                  initial={reduce ? false : { pathLength: 0, opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.35 }}
                >
                  <Icon name="check" size={40} />
                </motion.span>
              </motion.span>
              <h4 className="h-display mt-6 text-2xl text-royal-950 sm:text-3xl">
                Thank you{form.fullName ? `, ${form.fullName.split(" ")[0]}` : ""}!
              </h4>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-royal-900/70 sm:text-base">
                Your registration has been received. We&apos;ll be in touch shortly at{" "}
                <a
                  href={`mailto:${site.contact.register}`}
                  className="font-semibold text-royal-700 underline decoration-gold-400/60 underline-offset-2 hover:text-royal-900"
                >
                  {site.contact.register}
                </a>
                .
              </p>
              <button
                type="button"
                onClick={reset}
                className="btn-outline mt-7"
              >
                Submit another registration
              </button>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={reduce ? undefined : { opacity: 0 }}
              transition={{ duration: 0.3 }}
              onSubmit={handleSubmit}
              noValidate
            >
              {/* Segmented control */}
              <fieldset>
                <legend className={labelClass}>I am registering as a</legend>
                <div
                  role="tablist"
                  aria-label="Registrant type"
                  className="mt-3 flex flex-wrap gap-2"
                >
                  {tracks.map((t) => {
                    const active = track === t.key;
                    return (
                      <button
                        key={t.key}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setTrack(t.key)}
                        className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition ${
                          active
                            ? "border-transparent bg-royal-900 text-white shadow-card"
                            : "border-royal-100 bg-royal-50/60 text-royal-700 hover:border-royal-200 hover:bg-royal-50"
                        }`}
                      >
                        <Icon
                          name={t.icon}
                          size={18}
                          className={active ? "text-gold-300" : "text-royal-500"}
                        />
                        {t.label}
                      </button>
                    );
                  })}
                </div>
                <p className="mt-3 text-sm text-royal-900/65">{trackDescriptions[track]}</p>
              </fieldset>

              {/* Common fields */}
              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor="fullName" className={labelClass}>
                    Full name <span className="text-gold-600">*</span>
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    required
                    autoComplete="name"
                    value={form.fullName}
                    onChange={(e) => set("fullName", e.target.value)}
                    placeholder="e.g. Adaeze Okeke"
                    className={`mt-2 ${inputClass}`}
                  />
                </div>

                <div>
                  <label htmlFor="email" className={labelClass}>
                    Email <span className="text-gold-600">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) => set("email", e.target.value)}
                    placeholder="you@example.com"
                    className={`mt-2 ${inputClass}`}
                  />
                </div>

                <div>
                  <label htmlFor="phone" className={labelClass}>
                    Phone <span className="text-gold-600">*</span>
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    value={form.phone}
                    onChange={(e) => set("phone", e.target.value)}
                    placeholder="+234 ..."
                    className={`mt-2 ${inputClass}`}
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="state" className={labelClass}>
                    State <span className="text-gold-600">*</span>
                  </label>
                  <select
                    id="state"
                    name="state"
                    required
                    value={form.state}
                    onChange={(e) => set("state", e.target.value)}
                    className={`mt-2 ${inputClass}`}
                  >
                    <option value="" disabled>
                      Select your state
                    </option>
                    {nigerianStates.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Track-specific fields */}
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={track}
                  initial={reduce ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                >
                  {track === "school" && (
                    <div className="mt-5 grid gap-5 sm:grid-cols-2">
                      <div className="sm:col-span-2">
                        <label htmlFor="schoolName" className={labelClass}>
                          School name <span className="text-gold-600">*</span>
                        </label>
                        <input
                          id="schoolName"
                          name="schoolName"
                          type="text"
                          required
                          value={form.schoolName}
                          onChange={(e) => set("schoolName", e.target.value)}
                          placeholder="e.g. Greenfield International College"
                          className={`mt-2 ${inputClass}`}
                        />
                      </div>
                      <div>
                        <label htmlFor="numStudents" className={labelClass}>
                          Number of students
                        </label>
                        <input
                          id="numStudents"
                          name="numStudents"
                          type="number"
                          min={1}
                          value={form.numStudents}
                          onChange={(e) => set("numStudents", e.target.value)}
                          placeholder="e.g. 4"
                          className={`mt-2 ${inputClass}`}
                        />
                      </div>
                      <div>
                        <label htmlFor="principalName" className={labelClass}>
                          Principal&apos;s name
                        </label>
                        <input
                          id="principalName"
                          name="principalName"
                          type="text"
                          value={form.principalName}
                          onChange={(e) => set("principalName", e.target.value)}
                          placeholder="e.g. Mr. Tunde Bakare"
                          className={`mt-2 ${inputClass}`}
                        />
                      </div>
                    </div>
                  )}

                  {track === "student" && (
                    <div className="mt-5 grid gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="studentSchool" className={labelClass}>
                          School name <span className="text-gold-600">*</span>
                        </label>
                        <input
                          id="studentSchool"
                          name="schoolName"
                          type="text"
                          required
                          value={form.schoolName}
                          onChange={(e) => set("schoolName", e.target.value)}
                          placeholder="Your school"
                          className={`mt-2 ${inputClass}`}
                        />
                      </div>
                      <div>
                        <label htmlFor="classGrade" className={labelClass}>
                          Class / grade
                        </label>
                        <input
                          id="classGrade"
                          name="classGrade"
                          type="text"
                          value={form.classGrade}
                          onChange={(e) => set("classGrade", e.target.value)}
                          placeholder="e.g. SS2"
                          className={`mt-2 ${inputClass}`}
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <span className={labelClass}>Subjects of strength</span>
                        <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Subjects of strength">
                          {subjects.map((subject) => {
                            const active = form.strengths.includes(subject);
                            return (
                              <button
                                key={subject}
                                type="button"
                                aria-pressed={active}
                                onClick={() => toggleStrength(subject)}
                                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                                  active
                                    ? "border-transparent bg-gold-sheen text-royal-950 shadow-glow"
                                    : "border-royal-100 bg-royal-50/60 text-royal-700 hover:border-royal-200"
                                }`}
                              >
                                {active && <Icon name="check" size={14} />}
                                {subject}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  )}

                  {(track === "teacher" || track === "volunteer" || track === "sponsor") && (
                    <div className="mt-5 grid gap-5">
                      {(track === "teacher" || track === "sponsor") && (
                        <div>
                          <label htmlFor="org" className={labelClass}>
                            {track === "teacher" ? "School name" : "Organisation"}
                          </label>
                          <input
                            id="org"
                            name="schoolName"
                            type="text"
                            value={form.schoolName}
                            onChange={(e) => set("schoolName", e.target.value)}
                            placeholder={track === "teacher" ? "Your school" : "Your organisation"}
                            className={`mt-2 ${inputClass}`}
                          />
                        </div>
                      )}
                      <div>
                        <label htmlFor="message" className={labelClass}>
                          {track === "sponsor"
                            ? "How would you like to support?"
                            : "Tell us a little more"}
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          rows={4}
                          value={form.message}
                          onChange={(e) => set("message", e.target.value)}
                          placeholder="Optional — share any details that help us route your request."
                          className={`mt-2 ${inputClass} resize-y`}
                        />
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>

              {error && (
                <p className="mt-5 flex items-center gap-2 text-sm font-semibold text-red-600" role="alert">
                  <Icon name="bell" size={16} /> {error}
                </p>
              )}

              <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
                <button type="submit" className="btn-gold w-full px-8 py-3.5 sm:w-auto">
                  Submit Registration
                </button>
                <p className="flex items-center gap-2 text-xs text-royal-900/55">
                  <Icon name="shield" size={16} className="text-royal-400" />
                  Your details are kept private and used only to contact you.
                </p>
              </div>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
