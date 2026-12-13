
import { motion } from "framer-motion";
import { MapPin, Briefcase } from "lucide-react";
import { SectionHeading } from "./section-heading";
import { Reveal } from "./reveal";
import { experiences } from "./data";

export function Experience() {
  return (
    <section
      id="experience"
      className="relative bg-secondary/40 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Professional Experience"
          title="Four roles. One consistent record of clean books & on-time compliance."
          description="From a CA firm handling multi-sector clients to leading accounting operations at an agro-industry enterprise — each step expanded ownership across the full accounting lifecycle."
        />

        <div className="relative mt-14">
          {/* vertical rail */}
          <div
            aria-hidden
            className="absolute left-[19px] top-2 bottom-2 w-px bg-gradient-to-b from-accent/60 via-border to-transparent sm:left-[27px]"
          />

          <div className="space-y-8">
            {experiences.map((exp, idx) => (
              <Reveal key={`${exp.company}-${exp.role}`} direction="left" delay={idx * 0.05}>
                <div className="relative pl-12 sm:pl-20">
                  {/* node */}
                  <div className="absolute left-0 top-1.5 flex h-10 w-10 items-center justify-center rounded-full border-2 border-accent bg-background shadow-sm sm:h-14 sm:w-14">
                    <Briefcase className="h-4 w-4 text-accent sm:h-5 sm:w-5" />
                    {exp.current ? (
                      <span className="absolute -right-0.5 -top-0.5 flex h-3 w-3">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                        <span className="relative inline-flex h-3 w-3 rounded-full border-2 border-background bg-accent" />
                      </span>
                    ) : null}
                  </div>

                  <div className="group overflow-hidden rounded-xl border border-border bg-card p-6 shadow-sm transition hover:border-accent/40 hover:shadow-md sm:p-7">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <h3 className="font-serif text-xl font-semibold text-primary sm:text-2xl">
                          {exp.role}
                        </h3>
                        <div className="mt-1 flex items-center gap-2 text-sm font-medium text-accent">
                          {exp.company}
                        </div>
                      </div>
                      <div className="flex shrink-0 flex-col gap-1.5 sm:items-end">
                        <span className="inline-flex w-fit items-center rounded-full border border-border bg-secondary/60 px-3 py-1 text-xs font-medium text-foreground/80">
                          {exp.period}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                          <MapPin className="h-3 w-3" />
                          {exp.location}
                        </span>
                      </div>
                    </div>

                    <ul className="mt-5 space-y-2.5">
                      {exp.highlights.map((h, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground/80">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/70" />
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
