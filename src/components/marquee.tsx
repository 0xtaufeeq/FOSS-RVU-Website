const ITEMS = [
  "Linux",
  "Git",
  "Python",
  "Rust",
  "Self-hosting",
  "Open Standards",
  "GNU",
  "Docker",
  "Kubernetes",
  "Postgres",
  "Permissive Licenses",
  "Copyleft",
  "Wikipedia",
  "Firefox",
  "Blender",
];

export function Marquee() {
  return (
    <div className="marquee-mask relative overflow-hidden border-y border-line py-5">
      <div className="flex w-max animate-marquee">
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            aria-hidden={copy === 1}
            className="flex shrink-0 items-center"
          >
            {ITEMS.map((item) => (
              <li
                key={`${copy}-${item}`}
                className="flex items-center gap-8 px-8 text-sm tracking-tight text-muted"
              >
                {item}
                <span className="text-accent">✦</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
