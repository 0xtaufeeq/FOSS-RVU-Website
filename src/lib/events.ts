export type FossEvent = {
  title: string;
  kind: "Workshop" | "Hackathon" | "Meetup" | "Talk" | "Sprint";
  date: string; // human readable
  status: "upcoming" | "past";
  blurb: string;
  tags: string[];
};

export const events: FossEvent[] = [
  {
    title: "Git & Open Source 101",
    kind: "Workshop",
    date: "Aug 2026",
    status: "upcoming",
    blurb:
      "Hands-on session on version control, forking workflows and submitting your first pull request to a real project.",
    tags: ["git", "github", "beginner"],
  },
  {
    title: "FOSS Hack RVU",
    kind: "Hackathon",
    date: "Sep 2026",
    status: "upcoming",
    blurb:
      "A 24-hour build sprint where teams ship something useful and license it openly by the end of the day.",
    tags: ["hackathon", "build", "licensing"],
  },
  {
    title: "Linux & The Terminal",
    kind: "Workshop",
    date: "Oct 2026",
    status: "upcoming",
    blurb:
      "Demystifying the command line, the filesystem and shell scripting for people who have only ever clicked.",
    tags: ["linux", "cli", "shell"],
  },
  {
    title: "Intro to Self-Hosting",
    kind: "Talk",
    date: "Mar 2026",
    status: "past",
    blurb:
      "Why you might run your own services, and a tour of the tools that make owning your data approachable.",
    tags: ["self-hosting", "privacy"],
  },
  {
    title: "Contribution Sprint: Documentation",
    kind: "Sprint",
    date: "Feb 2026",
    status: "past",
    blurb:
      "We picked under-documented projects and spent an afternoon making them easier for the next person to use.",
    tags: ["docs", "contribution"],
  },
  {
    title: "Open Source Meetup #1",
    kind: "Meetup",
    date: "Jan 2026",
    status: "past",
    blurb:
      "The club's first gathering — lightning talks, introductions and a roadmap for the semester ahead.",
    tags: ["community", "meetup"],
  },
];
