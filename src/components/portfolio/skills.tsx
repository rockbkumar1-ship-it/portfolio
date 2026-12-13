
import { motion } from "framer-motion";
import { Gauge } from "lucide-react";
import { SectionHeading } from "./section-heading";
import { Reveal, StaggerGroup, staggerItem } from "./reveal";
import { skillGroups, coreCompetencies } from "./data";

function SkillBar({ name, level, delay }: { name: string; level: number; delay: number }) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-sm font-medium text-primary">{name}</span>
        <span className="font-mono text-xs text-muted-foreground">{level}%</span>
      </div>
      <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-secondary">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1.1, delay, ease: [0.22, 1, 0.36, 1] }}
          className="h-full rounded-full bg-gradient-to-r from-accent/80 to-accent"
        />
      </div>
    </div>
  );
}

export function Skills() {
  return (
    <section id="skills" className="relative bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Skills & Tools"
          title="The tools and disciplines behind every closed book"
          description="Expert-level command of Tally Prime and Advanced Excel, paired with a working knowledge of the full Indian taxation and audit landscape."
        />

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-10">
          {/* Left — proficiency bars */}
          <Reveal direction="up">
            <div className="h-full rounded-2xl border border-border bg-card p-7 shadow-sm sm:p-9">
              <h3 className="font-serif text-xl font-semibold text-primary sm:text-2xl">
                Software Proficiency
              </h3>
              <div className="gold-divider mt-3" />
              <div className="mt-7 space-y-6">
                {skillGroups.flatMap((group, gi) =>
                  group.items.map((item, ii) => (
                    <SkillBar
                      key={item.name}
                      name={item.name}
                      level={item.level}
                      delay={gi * 0.1 + ii * 0.08}
                    />
                  )),
                )}
              </div>
              <div className="mt-7 rounded-lg border border-accent/20 bg-accent/[0.04] p-4">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-accent">
                  <Gauge className="h-3.5 w-3.5" />
                  <span>Proficiency scale</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                  Expert (90%+) · Proficient (75–90%) · Working (60–75%) — self-assessed based on day-to-day accounting usage.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Right — core competencies grid */}
          <Reveal direction="up" delay={0.12}>
            <div className="h-full rounded-2xl border border-border bg-card p-7 shadow-sm sm:p-9">
              <h3 className="font-serif text-xl font-semibold text-primary sm:text-2xl">
                Core Competencies
              </h3>
              <div className="gold-divider mt-3" />
              <StaggerGroup className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2" stagger={0.07}>
                {coreCompetencies.map((c) => (
                  <motion.div
                    key={c.name}
                    variants={staggerItem}
                    className="group flex items-center gap-3 rounded-lg border border-border bg-secondary/40 px-3.5 py-3 transition hover:border-accent/40 hover:bg-accent/[0.04]"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-accent/15 text-accent transition group-hover:bg-accent group-hover:text-accent-foreground">
                      <c.icon className="h-4 w-4" />
                    </span>
                    <span className="text-sm font-medium leading-tight text-primary">{c.name}</span>
                  </motion.div>
                ))}
              </StaggerGroup>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
