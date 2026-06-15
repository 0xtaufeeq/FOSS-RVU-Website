import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { Reveal } from "@/components/reveal";
import { Container, Label } from "@/components/ui";
import { EventCard } from "@/components/cards";
import { events } from "@/lib/events";

export const metadata: Metadata = {
  title: "Events",
  description:
    "Workshops, hackathons, talks and contribution sprints run by the FOSS Club at RV University.",
};

export default function Events() {
  const upcoming = events.filter((e) => e.status === "upcoming");
  const past = events.filter((e) => e.status === "past");

  return (
    <>
      <PageHeader
        label="Events"
        title={
          <>
            Things we run, all year{" "}
            <span className="italic text-accent">round.</span>
          </>
        }
        intro="Workshops to get you started, hackathons to push you, and sprints where we give back to the projects we rely on. Everything is open to all RVU students."
      />

      {/* Upcoming */}
      <section className="py-16 sm:py-20">
        <Container>
          <div className="flex items-center justify-between">
            <Label>Upcoming</Label>
            <span className="font-mono text-xs text-muted">
              {upcoming.length} planned
            </span>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {upcoming.map((event, i) => (
              <Reveal key={event.title} delay={(i % 3) * 0.05}>
                <div className="h-full">
                  <EventCard event={event} />
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Past */}
      <section className="border-t border-line py-16 sm:py-20">
        <Container>
          <Label>Previously</Label>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {past.map((event, i) => (
              <Reveal key={event.title} delay={(i % 3) * 0.05}>
                <div className="h-full opacity-90">
                  <EventCard event={event} />
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
