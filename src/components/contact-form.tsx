"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

const interests = ["Coding", "Design", "Writing", "Events", "Just curious"];

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const [interest, setInterest] = useState<string | null>(null);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    // No backend wired up yet — swap this for your form handler / API route.
    setSent(true);
  }

  return (
    <div className="rounded-2xl border border-line bg-card p-6 sm:p-8">
      <AnimatePresence mode="wait">
        {sent ? (
          <motion.div
            key="done"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex min-h-[22rem] flex-col items-start justify-center"
          >
            <span className="grid h-12 w-12 place-items-center rounded-full bg-accent/10 text-xl text-accent">
              ✓
            </span>
            <h3 className="display mt-6 text-3xl">You&apos;re on the list.</h3>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
              Thanks for reaching out. We&apos;ll be in touch with details about
              the next meetup — keep an eye on your inbox.
            </p>
            <button
              onClick={() => setSent(false)}
              className="mt-6 text-sm text-accent link-underline"
            >
              Send another response
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={onSubmit}
            className="space-y-5"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Name" htmlFor="name">
                <input
                  id="name"
                  name="name"
                  required
                  placeholder="Ada Lovelace"
                  className="field"
                />
              </Field>
              <Field label="Email" htmlFor="email">
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="you@rvu.edu.in"
                  className="field"
                />
              </Field>
            </div>

            <Field label="What pulls you in?" htmlFor="interest">
              <div className="flex flex-wrap gap-2">
                {interests.map((opt) => (
                  <button
                    type="button"
                    key={opt}
                    onClick={() => setInterest(opt)}
                    className={`rounded-full border px-4 py-2 text-sm transition-colors duration-200 ${
                      interest === opt
                        ? "border-ink bg-ink text-paper"
                        : "border-line-strong text-muted hover:border-ink hover:text-ink"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </Field>

            <Field label="Message" htmlFor="message">
              <textarea
                id="message"
                name="message"
                rows={4}
                placeholder="Tell us what you're hoping to get out of the club…"
                className="field resize-none"
              />
            </Field>

            <button
              type="submit"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-medium text-paper transition-colors duration-300 hover:bg-accent hover:text-accent-contrast"
            >
              Send it over
              <span className="transition-transform duration-300 group-hover:translate-x-0.5">
                →
              </span>
            </button>
          </motion.form>
        )}
      </AnimatePresence>

      <style>{`
        .field {
          width: 100%;
          background: transparent;
          border: 1px solid var(--line-strong);
          border-radius: 0.75rem;
          padding: 0.7rem 0.9rem;
          font-size: 0.9rem;
          color: var(--ink);
          transition: border-color 0.2s ease;
        }
        .field::placeholder { color: var(--muted); opacity: 0.7; }
        .field:focus { outline: none; border-color: var(--accent); }
      `}</style>
    </div>
  );
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <label htmlFor={htmlFor} className="block">
      <span className="mb-2 block text-xs font-medium tracking-wide text-muted">
        {label}
      </span>
      {children}
    </label>
  );
}
