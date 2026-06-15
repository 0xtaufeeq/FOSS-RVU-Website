import Link from "next/link";
import { cn } from "@/lib/utils";

export function Container({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("mx-auto w-full max-w-6xl px-5 sm:px-8", className)}>
      {children}
    </div>
  );
}

export function Label({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span className={cn("label inline-flex items-center gap-2", className)}>
      <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" />
      {children}
    </span>
  );
}

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "solid" | "outline" | "ghost";
  className?: string;
};

export function Button({
  href,
  children,
  variant = "solid",
  className,
}: ButtonProps) {
  const base =
    "group inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-colors duration-300";
  const styles = {
    solid:
      "bg-ink text-paper hover:bg-accent hover:text-accent-contrast",
    outline:
      "border border-line-strong text-ink hover:border-ink hover:bg-ink hover:text-paper",
    ghost: "text-ink hover:text-accent",
  }[variant];

  const isExternal = href.startsWith("http");
  const content = (
    <>
      {children}
      <span
        aria-hidden
        className="transition-transform duration-300 group-hover:translate-x-0.5"
      >
        →
      </span>
    </>
  );

  if (isExternal) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className={cn(base, styles, className)}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={cn(base, styles, className)}>
      {content}
    </Link>
  );
}

export function SectionHeading({
  label,
  title,
  intro,
  className,
}: {
  label: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("max-w-2xl", className)}>
      <Label>{label}</Label>
      <h2 className="display mt-5 text-4xl sm:text-5xl">{title}</h2>
      {intro ? (
        <p className="mt-5 text-base leading-relaxed text-muted">{intro}</p>
      ) : null}
    </div>
  );
}
