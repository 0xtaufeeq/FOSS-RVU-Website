import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { Reveal } from "@/components/reveal";
import { Container, Label } from "@/components/ui";
import { ContactForm } from "@/components/contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Join the FOSS Club at RV University or get in touch with the team.",
};

const channels = [
  {
    label: "Email",
    value: "foss@rvu.edu.in",
    href: "mailto:foss@rvu.edu.in",
  },
  { label: "Discord", value: "Join the server", href: "https://discord.com" },
  { label: "GitHub", value: "github.com/foss-rvu", href: "https://github.com" },
  {
    label: "Instagram",
    value: "@foss.rvu",
    href: "https://www.instagram.com",
  },
];

export default function Contact() {
  return (
    <>
      <PageHeader
        label="Get in touch"
        title={
          <>
            Come build with us, or just{" "}
            <span className="italic text-accent">say hi.</span>
          </>
        }
        intro="Membership is open to every RV University student, year-round. Fill in the form and we'll loop you into the next meetup."
      />

      <section className="py-16 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
            <div>
              <Reveal>
                <Label>Reach us</Label>
              </Reveal>
              <Reveal delay={0.05}>
                <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
                  Prefer a direct line? We&apos;re around on all the usual
                  channels — pick whichever is easiest.
                </p>
              </Reveal>

              <div className="mt-10 divide-y divide-line border-y border-line">
                {channels.map((c, i) => (
                  <Reveal key={c.label} delay={i * 0.05}>
                    <a
                      href={c.href}
                      target={c.href.startsWith("http") ? "_blank" : undefined}
                      rel="noreferrer"
                      className="group flex items-center justify-between py-5"
                    >
                      <span className="label">{c.label}</span>
                      <span className="flex items-center gap-3 text-base transition-colors group-hover:text-accent">
                        {c.value}
                        <span className="text-muted transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-accent">
                          ↗
                        </span>
                      </span>
                    </a>
                  </Reveal>
                ))}
              </div>

              <Reveal delay={0.1}>
                <div className="mt-10 rounded-xl border border-line bg-card p-6">
                  <p className="label">Find us on campus</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    RV University, RV Vidyaniketan Post, Mysuru Road,
                    Bengaluru 560059. We meet through the semester — times go
                    out on Discord and Instagram.
                  </p>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.1}>
              <ContactForm />
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
