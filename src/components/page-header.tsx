import { Container, Label } from "./ui";
import { Reveal } from "./reveal";

export function PageHeader({
  label,
  title,
  intro,
}: {
  label: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="dotgrid pointer-events-none absolute inset-0 opacity-50" />
      <Container className="relative pb-16 pt-16 sm:pb-20 sm:pt-24">
        <Reveal>
          <Label>{label}</Label>
        </Reveal>
        <Reveal delay={0.05}>
          <h1 className="display mt-6 max-w-4xl text-5xl sm:text-6xl">
            {title}
          </h1>
        </Reveal>
        {intro ? (
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
              {intro}
            </p>
          </Reveal>
        ) : null}
      </Container>
    </section>
  );
}
