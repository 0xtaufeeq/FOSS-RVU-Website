import Link from "next/link";
import { Container } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden">
      <div className="dotgrid pointer-events-none absolute inset-0 opacity-50" />
      <Container className="relative flex min-h-[70vh] flex-col items-center justify-center text-center">
        <span className="font-mono text-sm text-accent">404 · not found</span>
        <h1 className="display mt-6 text-5xl sm:text-7xl">
          This route returned <span className="italic text-accent">null</span>.
        </h1>
        <p className="mt-6 max-w-md text-muted">
          The page you&apos;re after doesn&apos;t exist — or it moved. Let&apos;s
          get you back to something real.
        </p>
        <Link
          href="/"
          className="group mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-paper transition-colors duration-300 hover:bg-accent hover:text-accent-contrast"
        >
          Back home
          <span className="transition-transform duration-300 group-hover:translate-x-0.5">
            →
          </span>
        </Link>
      </Container>
    </section>
  );
}
