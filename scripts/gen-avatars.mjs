import { mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const outDir = join(__dirname, "..", "public", "team");
mkdirSync(outDir, { recursive: true });

const members = [
  ["taufeeq-riyaz", "Taufeeq Riyaz"],
  ["samarth-kadam", "Samarth Kadam"],
  ["lavanya-sodhani", "Lavanya Sodhani"],
  ["chandana-d", "Chandana D"],
  ["vikas-y-s", "Vikas Y S"],
  ["charan-kumar-s", "Charan Kumar S"],
  ["mithun-kumar-r", "Mithun Kumar R"],
  ["aditya-p-dixit", "Aditya P Dixit"],
  ["sanjana-pal", "Sanjana Pal"],
  ["aryan-kulkarni", "Aryan Kulkarni"],
  ["naksh-p", "Naksh P"],
];

const initials = (name) =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");

// Restrained, paper-toned backgrounds — editorial, not loud.
const bgs = ["#f1efe6", "#eef0ea", "#f0ece4", "#edeee8", "#f1ece6"];

members.forEach(([slug, name], i) => {
  const bg = bgs[i % bgs.length];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 600 600" role="img" aria-label="${name} placeholder portrait">
  <defs>
    <pattern id="dots" width="26" height="26" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1.4" fill="#16160f" opacity="0.07"/>
    </pattern>
  </defs>
  <rect width="600" height="600" fill="${bg}"/>
  <rect width="600" height="600" fill="url(#dots)"/>
  <text x="40" y="64" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="20" letter-spacing="3" fill="#16160f" opacity="0.45">FOSS · RVU</text>
  <text x="300" y="330" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="200" fill="#16160f" opacity="0.86">${initials(name)}</text>
  <text x="300" y="540" text-anchor="middle" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="18" letter-spacing="2" fill="#1c7d4d">PHOTO PLACEHOLDER</text>
</svg>`;
  writeFileSync(join(outDir, `${slug}.svg`), svg, "utf8");
});

console.log(`Generated ${members.length} avatar placeholders in public/team/`);
