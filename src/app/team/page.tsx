import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { Reveal } from "@/components/reveal";
import { Container, Label, Button } from "@/components/ui";
import { TeamCard } from "@/components/cards";
import { team } from "@/lib/team";

export const metadata: Metadata = {
  title: "Team",
  description:
    "Meet the core team running the FOSS Club at RV University for the year.",
};

export default function Team() {
  return (
    <>
      <PageHeader
        label="The people"
        title={
          <>
            The crew keeping it{" "}
            <span className="italic text-accent">open.</span>
          </>
        }
        intro="A volunteer-run core team of students who organise the workshops, hackathons and everything in between. Photos are placeholders for now — the real faces are on their way."
      />

      <section className="py-16 sm:py-20">
        <Container>
          <div className="flex items-center justify-between">
            <Label>Core team · 2026</Label>
            <span className="font-mono text-xs text-muted">
              {team.length} members
            </span>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 lg:grid-cols-4">
            {team.map((member, i) => (
              <Reveal key={member.slug} delay={(i % 4) * 0.05}>
                <TeamCard member={member} index={i} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Join the team */}
      <section className="border-t border-line py-20 sm:py-24">
        <Container>
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
              <div className="max-w-xl">
                <h2 className="display text-3xl sm:text-4xl">
                  Want your photo up here next year?
                </h2>
                <p className="mt-4 text-base leading-relaxed text-muted">
                  The team is rebuilt every year from members who show up and
                  do the work. Start by joining — the rest follows.
                </p>
              </div>
              <Button href="/contact">Get involved</Button>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
