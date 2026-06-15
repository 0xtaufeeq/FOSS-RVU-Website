import type { Member } from "@/lib/team";
import type { FossEvent } from "@/lib/events";

/* eslint-disable @next/next/no-img-element */
export function TeamCard({ member, index }: { member: Member; index: number }) {
  return (
    <article className="group">
      <div className="relative aspect-[4/5] overflow-hidden rounded-xl border border-line bg-card">
        <img
          src={member.image}
          alt={member.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
        />
        <span className="absolute left-3 top-3 rounded-full bg-paper/85 px-2.5 py-1 font-mono text-[0.65rem] text-muted backdrop-blur">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <div className="mt-4 flex items-baseline justify-between gap-3">
        <h3 className="text-base font-medium tracking-tight">{member.name}</h3>
      </div>
      <p className="mt-0.5 text-sm text-accent">{member.role}</p>
    </article>
  );
}

const kindAccent: Record<FossEvent["kind"], string> = {
  Workshop: "Workshop",
  Hackathon: "Hackathon",
  Meetup: "Meetup",
  Talk: "Talk",
  Sprint: "Sprint",
};

export function EventCard({ event }: { event: FossEvent }) {
  return (
    <article className="group flex flex-col justify-between rounded-xl border border-line bg-card p-6 transition-colors duration-300 hover:border-line-strong">
      <div>
        <div className="flex items-center justify-between">
          <span className="label">{kindAccent[event.kind]}</span>
          <span
            className={`rounded-full px-2.5 py-1 font-mono text-[0.65rem] ${
              event.status === "upcoming"
                ? "bg-accent/10 text-accent"
                : "bg-ink/5 text-muted"
            }`}
          >
            {event.status === "upcoming" ? "Upcoming" : "Past"}
          </span>
        </div>
        <h3 className="display mt-4 text-2xl">{event.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted">{event.blurb}</p>
      </div>
      <div className="mt-6 flex items-center justify-between border-t border-line pt-4">
        <span className="text-sm font-medium">{event.date}</span>
        <ul className="flex gap-2">
          {event.tags.slice(0, 2).map((tag) => (
            <li
              key={tag}
              className="font-mono text-[0.65rem] text-muted"
            >
              #{tag}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
