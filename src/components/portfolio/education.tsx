
import { motion } from "framer-motion";
import { GraduationCap, Calendar } from "lucide-react";
import { SectionHeading } from "./section-heading";
import { StaggerGroup, staggerItem } from "./reveal";
import { education } from "./data";

export function Education() {
  return (
    <section id="education" className="relative bg-secondary/40 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Education"
          title="Academic foundation in commerce"
          description="A consistent commerce-track academic background — from school to undergraduate — providing the bedrock for a career in accounting and finance."
        />

        <StaggerGroup className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3" stagger={0.1}>
          {education.map((e) => (
            <motion.article
              key={e.degree}
              variants={staggerItem}
              className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card p-7 shadow-sm transition hover:border-accent/40 hover:shadow-md"
            >
              {/* top accent bar */}
              <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-accent/0 via-accent to-accent/0 opacity-0 transition group-hover:opacity-100" />

              <div className="flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/15 text-accent ring-1 ring-accent/20 transition group-hover:bg-accent group-hover:text-accent-foreground">
                  <GraduationCap className="h-6 w-6" />
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                  <Calendar className="h-3.5 w-3.5" />
                  {e.year}
                </span>
              </div>

              <h3 className="mt-5 font-serif text-lg font-semibold leading-snug text-primary">
                {e.degree}
              </h3>
              <p className="mt-2 text-sm text-foreground/75">{e.institution}</p>

              <div className="mt-auto pt-6">
                <div className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                  Score
                </div>
                <div className="mt-1 flex items-baseline gap-1.5">
                  <span className="font-serif text-2xl font-bold text-primary">{e.score}</span>
                  <span className="text-xs text-muted-foreground">aggregate</span>
                </div>
              </div>
            </motion.article>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
