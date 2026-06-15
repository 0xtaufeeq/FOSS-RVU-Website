import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { Reveal } from "@/components/reveal";
import { Container, Label, Button } from "@/components/ui";

export const metadata: Metadata = {
  title: "About",
  description:
    "Who we are, why open source matters, and what the FOSS Club at RV University stands for.",
};

const values = [
  {
    title: "Open by default",
    body: "If we build it, we share it. Code, notes, slides — out in the open where the next person can learn from it.",
  },
  {
    title: "Curiosity over credentials",
    body: "You don't need to be a 10x developer. You need to want to know how things work. The rest we figure out together.",
  },
  {
    title: "Give back",
    body: "Open source runs on contribution. We treat fixing a typo in the docs as seriously as shipping a feature.",
  },
  {
    title: "Lower the barrier",
    body: "The hardest part of open source is the first step. Our job is to make that first step feel obvious.",
  },
];

const timeline = [
  {
    year: "The idea",
    body: "A handful of students kept ending up in the same conversations about Linux, licensing and why their favourite tools were free. A club was the obvious next step.",
  },
  {
    year: "Getting going",
    body: "First meetup, first workshop, first pull request merged from a club session. The room kept growing.",
  },
  {
    year: "Today",
    body: "A cross-discipline community running workshops, hackathons and contribution sprints throughout the year — open to every student at RVU.",
  },
];

export default function About() {
  return (
    <>
      <PageHeader
        label="About the club"
        title={
          <>
            A community for people who&apos;d rather{" "}
            <span className="italic text-accent">read the source.</span>
          </>
        }
        intro="FOSS Club is the free and open source software community at RV University, Bengaluru. We exist to make open source feel reachable — for everyone, not just the people who already get it."
      />

      {/* Mission */}
      <section className="py-20 sm:py-28">
        <Container>
          <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr] md:gap-20">
            <Reveal>
              <Label>Our mission</Label>
            </Reveal>
            <div>
              <Reveal>
                <p className="display text-3xl leading-[1.25] sm:text-4xl sm:leading-[1.2]">
                  To make every student at RV University fluent in the tools,
                  habits and culture of open source — and confident enough to
                  contribute to them.
                </p>
              </Reveal>
              <Reveal delay={0.05}>
                <p className="mt-8 text-base leading-relaxed text-muted">
                  Free and open source software powers almost everything you
                  touch — your phone, the web, the cloud, the languages you
                  learn in class. Yet most students only ever consume it. We
                  want to change which side of that line you stand on. Through
                  hands-on sessions and real contribution, we turn &ldquo;I use
                  open source&rdquo; into &ldquo;I help build it.&rdquo;
                </p>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* Values */}
      <section className="border-t border-line py-20 sm:py-28">
        <Container>
          <Reveal>
            <Label>What we stand for</Label>
          </Reveal>
          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.05}>
                <div className="h-full bg-paper p-8 sm:p-10">
                  <h3 className="text-xl font-medium tracking-tight">
                    {v.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {v.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Story timeline */}
      <section className="border-t border-line py-20 sm:py-28">
        <Container>
          <Reveal>
            <Label>How we got here</Label>
          </Reveal>
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {timeline.map((t, i) => (
              <Reveal key={t.year} delay={i * 0.06}>
                <div className="border-t border-line-strong pt-5">
                  <span className="font-mono text-sm text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 text-lg font-medium">{t.year}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {t.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="border-t border-line py-20 sm:py-24">
        <Container>
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
              <h2 className="display max-w-xl text-3xl sm:text-4xl">
                Like the sound of it? Come find us.
              </h2>
              <div className="flex gap-3">
                <Button href="/team" variant="outline">
                  Meet the team
                </Button>
                <Button href="/contact">Join the club</Button>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
