import Link from "next/link";
import { Container } from "./ui";

const nav = [
  { href: "/about", label: "About" },
  { href: "/events", label: "Events" },
  { href: "/team", label: "Team" },
  { href: "/contact", label: "Contact" },
];

const social = [
  { href: "https://github.com", label: "GitHub" },
  { href: "https://discord.com", label: "Discord" },
  { href: "https://www.instagram.com", label: "Instagram" },
  { href: "https://www.linkedin.com", label: "LinkedIn" },
];

export function Footer() {
  return (
    <footer className="mt-24 border-t border-line">
      <Container className="py-14">
        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1fr]">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <span className="grid h-8 w-8 place-items-center rounded-md border border-line-strong font-mono text-[13px]">
                {"</>"}
              </span>
              <span className="text-sm font-semibold tracking-tight">
                FOSS Club · RV University
              </span>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-muted">
              A student community building in the open at RV University,
              Bengaluru. Everyone is welcome — bring curiosity, leave with
              a commit.
            </p>
          </div>

          <div>
            <p className="label">Explore</p>
            <ul className="mt-4 space-y-2.5">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="link-underline text-sm text-muted transition-colors hover:text-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="label">Elsewhere</p>
            <ul className="mt-4 space-y-2.5">
              {social.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="link-underline text-sm text-muted transition-colors hover:text-ink"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} FOSS Club, RV University.</p>
          <p className="font-mono">
            Built in the open · Released under the spirit of FOSS
          </p>
        </div>
      </Container>
    </footer>
  );
}
