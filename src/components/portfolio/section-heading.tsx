
import { Reveal } from "./reveal";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  light = false,
}: SectionHeadingProps) {
  const isCenter = align === "center";

  return (
    <Reveal
      direction="up"
      className={`flex flex-col gap-3 ${isCenter ? "items-center text-center" : "items-start text-left"}`}
    >
      <div className="flex items-center gap-3">
        <span className="h-px w-8 bg-accent" />
        <span
          className={`text-xs font-semibold uppercase tracking-[0.25em] ${light ? "text-accent" : "text-accent"}`}
        >
          {eyebrow}
        </span>
      </div>
      <h2
        className={`font-serif text-3xl font-semibold leading-tight tracking-tight sm:text-4xl md:text-5xl ${light ? "text-primary-foreground" : "text-primary"}`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`max-w-2xl text-base leading-relaxed sm:text-lg ${light ? "text-primary-foreground/70" : "text-muted-foreground"} ${isCenter ? "mx-auto" : ""}`}
        >
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
