"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { Container } from "./ui";

export function Hero() {
  const reduce = useReducedMotion();
  const ease = [0.22, 1, 0.36, 1] as const;

  const up = (i: number) => ({
    initial: reduce ? false : { opacity: 0, y: 22 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay: 0.05 * i, ease },
  });

  return (
    <section className="relative overflow-hidden">
      <div className="dotgrid pointer-events-none absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-line" />

      <Container className="relative pb-16 pt-20 sm:pt-28">
        <motion.div {...up(0)}>
          <span className="label inline-flex items-center gap-2">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" />
            Free &amp; Open Source Software · RV University
          </span>
        </motion.div>

        <motion.h1
          {...up(1)}
          className="display mt-7 max-w-4xl text-[2.75rem] leading-[0.98] sm:text-7xl"
        >
          We build software{" "}
          <span className="italic text-accent">in the open</span>, and learn
          out loud.
        </motion.h1>

        <motion.p
          {...up(2)}
          className="mt-7 max-w-xl text-lg leading-relaxed text-muted"
        >
          FOSS Club is the student community at RV University for everyone
          curious about free and open source software — from your first pull
          request to running your own servers.
        </motion.p>

        <motion.div {...up(3)} className="mt-9 flex flex-wrap items-center gap-3">
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-paper transition-colors duration-300 hover:bg-accent hover:text-accent-contrast"
          >
            Join the club
            <span className="transition-transform duration-300 group-hover:translate-x-0.5">
              →
            </span>
          </Link>
          <Link
            href="/events"
            className="inline-flex items-center gap-2 rounded-full border border-line-strong px-6 py-3 text-sm font-medium transition-colors duration-300 hover:border-ink"
          >
            See what we&apos;re doing
          </Link>
        </motion.div>

        <motion.div
          {...up(4)}
          className="mt-16 grid max-w-2xl grid-cols-3 gap-px overflow-hidden rounded-xl border border-line bg-line"
        >
          {[
            ["10+", "events a year"],
            ["1 club", "every discipline"],
            ["100%", "open by default"],
          ].map(([stat, label]) => (
            <div key={label} className="bg-paper px-5 py-6">
              <div className="display text-3xl sm:text-4xl">{stat}</div>
              <div className="mt-1 text-xs text-muted">{label}</div>
            </div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
