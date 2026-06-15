import Link from "next/link";
import { Hero } from "@/components/hero";
import { Marquee } from "@/components/marquee";
import { Reveal } from "@/components/reveal";
import { Container, Label, SectionHeading, Button } from "@/components/ui";
import { EventCard } from "@/components/cards";
import { events } from "@/lib/events";

const pillars = [
  {
    no: "01",
    title: "Learn by contributing",
    body: "Workshops on Git, Linux and the tools real projects use — then we point that skill at actual open source repos.",
  },
  {
    no: "02",
    title: "Build & ship",
    body: "Hackathons and build sprints where the only rule is that what you make goes out under an open license.",
  },
  {
    no: "03",
    title: "Own your stack",
    body: "Self-hosting, privacy and open standards — understanding the software you depend on, not just using it.",
  },
  {
    no: "04",
    title: "A community, not a club",
    body: "Lightning talks, study jams and a room full of people who'd rather read the source than guess.",
  },
];

export default function Home() {
  const upcoming = events.filter((e) => e.status === "upcoming").slice(0, 3);

  return (
    <>
      <Hero />

      <Marquee />

      {/* Manifesto */}
      <section className="py-24 sm:py-32">
        <Container>
          <Reveal>
            <Label>What we&apos;re about</Label>
          </Reveal>
          <Reveal delay={0.05}>
            <p className="display mt-8 max-w-4xl text-3xl leading-[1.25] sm:text-[2.6rem] sm:leading-[1.2]">
              Open source is how the most important software in the world gets
              made — collaboratively, transparently, and{" "}
              <span className="italic text-accent">freely</span>. We think
              every student should know how to take part in that.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-xl text-base leading-relaxed text-muted">
              No prior experience required. Whether you write code, design,
              write, or just like figuring out how things work, there&apos;s a
              place for you here.
            </p>
          </Reveal>
        </Container>
      </section>

      {/* Pillars */}
      <section className="border-t border-line py-24 sm:py-28">
        <Container>
          <SectionHeading
            label="What we do"
            title="Four ways we keep it open."
            intro="Everything we run ladders up to the same idea — make open source approachable and worth doing."
          />
          <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
            {pillars.map((p, i) => (
              <Reveal key={p.no} delay={i * 0.05}>
                <div className="group h-full bg-paper p-8 transition-colors duration-300 hover:bg-card sm:p-10">
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-sm text-accent">{p.no}</span>
                    <h3 className="text-xl font-medium tracking-tight">
                      {p.title}
                    </h3>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-muted">
                    {p.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Events preview */}
      <section className="border-t border-line py-24 sm:py-28">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              label="What's next"
              title="Upcoming on the calendar."
            />
            <Reveal>
              <Button href="/events" variant="outline">
                All events
              </Button>
            </Reveal>
          </div>
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {upcoming.map((event, i) => (
              <Reveal key={event.title} delay={i * 0.05}>
                <div className="h-full">
                  <EventCard event={event} />
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="border-t border-line py-24 sm:py-32">
        <Container>
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-line bg-ink px-8 py-16 text-paper sm:px-16 sm:py-20">
              <div className="dotgrid pointer-events-none absolute inset-0 opacity-[0.08]" />
              <div className="relative">
                <Label className="!text-paper/60">Join us</Label>
                <h2 className="display mt-6 max-w-2xl text-4xl sm:text-5xl">
                  Pull up a chair. Bring your curiosity.
                </h2>
                <p className="mt-5 max-w-md text-paper/70">
                  Membership is open to every student at RV University. No
                  experience needed — just show up.
                </p>
                <div className="mt-9 flex flex-wrap gap-3">
                  <Link
                    href="/contact"
                    className="group inline-flex items-center gap-2 rounded-full bg-paper px-6 py-3 text-sm font-medium text-ink transition-colors duration-300 hover:bg-accent hover:text-accent-contrast"
                  >
                    Become a member
                    <span className="transition-transform duration-300 group-hover:translate-x-0.5">
                      →
                    </span>
                  </Link>
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 rounded-full border border-paper/25 px-6 py-3 text-sm font-medium text-paper transition-colors duration-300 hover:border-paper"
                  >
                    Read our story
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
