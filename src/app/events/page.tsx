import type { Metadata } from "next";
import { Reveal } from "@/components/reveal";
import { Container } from "@/components/ui";
import { events, FossEvent } from "@/lib/events";

export const metadata: Metadata = {
  title: "Events",
  description:
    "Workshops, hackathons, talks and contribution sprints run by FOSS United at RV University.",
};

function RetroEventCard({ event }: { event: FossEvent }) {
  const isUpcoming = event.status === "upcoming";
  return (
    <article className="group relative flex h-full flex-col justify-between border-2 border-ink dark:border-paper bg-paper dark:bg-ink p-6 font-mono shadow-[4px_4px_0px_0px_rgba(22,22,15,1)] dark:shadow-[4px_4px_0px_0px_rgba(236,234,223,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(22,22,15,1)] dark:hover:shadow-[2px_2px_0px_0px_rgba(236,234,223,1)] transition-all duration-150">
      <div>
        <div className="flex items-center justify-between border-b border-ink/20 dark:border-paper/20 pb-3">
          <span className="text-xs font-bold text-accent uppercase tracking-wider">
            [{event.kind}]
          </span>
          <span
            className={`px-2 py-0.5 text-[10px] font-bold ${
              isUpcoming
                ? "bg-accent text-accent-contrast"
                : "border border-ink/40 dark:border-paper/40 text-ink/70 dark:text-paper/70"
            }`}
          >
            {isUpcoming ? "RUNNING" : "COMPLETED"}
          </span>
        </div>
        
        <h3 className="text-lg font-bold text-ink dark:text-paper mt-4 group-hover:text-accent transition-colors duration-300">
          {event.title}
        </h3>
        
        <p className="mt-3 text-sm leading-relaxed text-ink/80 dark:text-paper/80">
          {event.blurb}
        </p>
      </div>
      
      <div className="mt-6 border-t border-dashed border-ink/20 dark:border-paper/20 pt-4 flex items-center justify-between">
        <span className="text-sm font-bold text-ink dark:text-paper">{event.date}</span>
        <ul className="flex gap-2">
          {event.tags.slice(0, 2).map((tag) => (
            <li
              key={tag}
              className="text-[10px] text-accent"
            >
              #{tag}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export default function Events() {
  const upcoming = events.filter((e) => e.status === "upcoming");
  const past = events.filter((e) => e.status === "past");

  return (
    <>
      {/* Terminal Header */}
      <section className="py-12 sm:py-16">
        <Container>
          <Reveal>
            <div className="border-2 border-ink dark:border-paper rounded-none bg-paper dark:bg-ink shadow-[6px_6px_0px_0px_rgba(22,22,15,1)] dark:shadow-[6px_6px_0px_0px_rgba(236,234,223,1)] overflow-hidden font-mono">
              <div className="flex items-center justify-between border-b-2 border-ink dark:border-paper bg-ink dark:bg-paper text-paper dark:text-ink px-4 py-2.5 text-xs font-semibold">
                <div className="flex items-center gap-1.5">
                  <span className="h-3.5 w-3.5 rounded-full bg-[#ff5f56]" />
                  <span className="h-3.5 w-3.5 rounded-full bg-[#ffbd2e]" />
                  <span className="h-3.5 w-3.5 rounded-full bg-[#27c93f]" />
                </div>
                <div>events.sh</div>
                <div className="w-12" />
              </div>
              <div className="p-6 sm:p-10 space-y-4">
                <div className="text-accent font-bold">&gt; fetch events --info</div>
                <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink dark:text-paper font-mono">
                  Things we run, all year round.
                </h1>
                <p className="text-base leading-relaxed text-ink/80 dark:text-paper/80 max-w-2xl pt-2">
                  Workshops to get you started, hackathons to push you, and sprints where we give back to the projects we rely on. Everything is open to all RVU students.
                </p>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Upcoming */}
      <section className="py-12">
        <Container>
          <Reveal>
            <div className="flex items-center gap-2 mb-8 font-mono text-sm">
              <span className="text-accent font-bold">$</span>
              <span className="text-ink dark:text-paper font-bold">foss-cli get-events --status=upcoming</span>
              <span className="text-xs text-muted ml-auto">[{upcoming.length} entry]</span>
            </div>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {upcoming.map((event, i) => (
              <Reveal key={event.title} delay={(i % 3) * 0.05}>
                <div className="h-full">
                  <RetroEventCard event={event} />
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Past */}
      <section className="py-12 pb-24">
        <Container>
          <Reveal>
            <div className="flex items-center gap-2 mb-8 border-t-2 border-dashed border-ink/10 dark:border-paper/10 pt-12 font-mono text-sm">
              <span className="text-accent font-bold">$</span>
              <span className="text-ink dark:text-paper font-bold">foss-cli get-events --status=past</span>
              <span className="text-xs text-muted ml-auto">[{past.length} entries]</span>
            </div>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {past.map((event, i) => (
              <Reveal key={event.title} delay={(i % 3) * 0.05}>
                <div className="h-full">
                  <RetroEventCard event={event} />
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
