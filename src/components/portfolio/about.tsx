
import { Reveal, StaggerGroup, staggerItem } from "./reveal";
import { SectionHeading } from "./section-heading";
import { profile, personalStrengths, languages, hobbies } from "./data";
import { motion } from "framer-motion";
import { Quote, Sparkles, Globe2, Heart } from "lucide-react";

export function About() {
  return (
    <section id="about" className="relative bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="A detail-oriented accountant built for compliance & closure"
          description="Four years across CA firms and agro-industry enterprises, sharpening the disciplines that keep books clean, audits smooth, and statutory deadlines penalty-free."
        />

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-[1.6fr_1fr] lg:gap-10">
          {/* Summary card */}
          <Reveal direction="up">
            <div className="relative h-full overflow-hidden rounded-2xl border border-border bg-card p-7 sm:p-9 shadow-sm">
              <div className="absolute right-6 top-6 text-accent/15">
                <Quote className="h-16 w-16" />
              </div>
              <div className="relative">
                <span className="font-serif text-2xl font-semibold text-primary sm:text-3xl">
                  Professional Summary
                </span>
                <div className="gold-divider mt-3" />
                <p className="mt-5 text-[15px] leading-[1.75] text-foreground/85 sm:text-base">
                  {profile.summary}
                </p>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-3 border-t border-border pt-6 sm:grid-cols-3">
                {[
                  { k: "Currently", v: "Sr. Accountant, Aquamatrix Agro" },
                  { k: "Based in", v: "Pune, Maharashtra" },
                  { k: "Core tools", v: "Tally Prime · Excel" },
                ].map((item) => (
                  <div key={item.k}>
                    <div className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                      {item.k}
                    </div>
                    <div className="mt-1 text-sm font-medium text-primary">{item.v}</div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Right column: strengths + languages + hobbies */}
          <div className="flex flex-col gap-6">
            <Reveal direction="up" delay={0.1}>
              <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-md bg-accent/15 text-accent">
                    <Sparkles className="h-4 w-4" />
                  </span>
                  <h3 className="font-serif text-lg font-semibold text-primary">
                    Personal Strengths
                  </h3>
                </div>
                <ul className="mt-4 space-y-2.5">
                  {personalStrengths.map((s) => (
                    <li
                      key={s}
                      className="flex items-start gap-2.5 text-sm text-foreground/85"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal direction="up" delay={0.18}>
              <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-md bg-accent/15 text-accent">
                    <Globe2 className="h-4 w-4" />
                  </span>
                  <h3 className="font-serif text-lg font-semibold text-primary">Languages</h3>
                </div>
                <div className="mt-4 grid grid-cols-3 gap-2">
                  {languages.map((l) => (
                    <div
                      key={l.name}
                      className="rounded-lg border border-border bg-secondary/50 px-3 py-2.5 text-center"
                    >
                      <div className="text-sm font-semibold text-primary">{l.name}</div>
                      <div className="text-[10px] uppercase tracking-wider text-muted-foreground">
                        {l.level}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal direction="up" delay={0.26}>
              <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-md bg-accent/15 text-accent">
                    <Heart className="h-4 w-4" />
                  </span>
                  <h3 className="font-serif text-lg font-semibold text-primary">
                    Hobbies & Interests
                  </h3>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {hobbies.map((h) => (
                    <span
                      key={h}
                      className="inline-flex items-center rounded-full border border-accent/30 bg-accent/5 px-3.5 py-1.5 text-xs font-medium text-primary"
                    >
                      {h}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
