export type Member = {
  name: string;
  role: string;
  /** kebab-case identifier, also the placeholder/photo filename */
  slug: string;
  /**
   * Path to the member's photo. A placeholder SVG lives at this path today —
   * drop a real photo (same filename, e.g. taufeeq-riyaz.jpg) into /public/team
   * and update the extension here to swap it in.
   */
  image: string;
};

/**
 * Core team, ordered by office. Photos are placeholders for now — see the
 * `image` field above for how to replace them.
 */
export const team: Member[] = [
  { name: "Taufeeq Riyaz", role: "President", slug: "taufeeq-riyaz" },
  { name: "Vishvesh K S", role: "President's bestie", slug: "" },
  { name: "Samarth Kadam", role: "Vice President", slug: "samarth-kadam" },
  { name: "Lavanya Sodhani", role: "Secretary", slug: "lavanya-sodhani" },
  { name: "Chandana D", role: "Joint Secretary", slug: "chandana-d" },
  { name: "Vikas Y S", role: "Treasurer", slug: "vikas-y-s" },
  { name: "Charan Kumar S", role: "Assistant Treasurer", slug: "charan-kumar-s" },
  { name: "Mithun Kumar R", role: "Tech Lead", slug: "mithun-kumar-r" },
  { name: "Aditya P Dixit", role: "Open Source Lead", slug: "aditya-p-dixit" },
  { name: "Sanjana Pal", role: "Event Lead", slug: "sanjana-pal" },
  { name: "Aryan Kulkarni", role: "Secretary", slug: "aryan-kulkarni" },
  { name: "Naksh P", role: "PR and Media", slug: "naksh-p" },
].map((m) => ({ ...m, image: `/team/${m.slug}.svg` }));

export function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("");
}
