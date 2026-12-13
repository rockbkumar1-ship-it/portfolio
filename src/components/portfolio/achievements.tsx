
import { motion } from "framer-motion";
import { SectionHeading } from "./section-heading";
import { StaggerGroup, staggerItem } from "./reveal";
import { achievements } from "./data";

export function Achievements() {
  return (
    <section
      id="achievements"
      className="relative isolate overflow-hidden bg-navy-gradient py-20 text-primary-foreground sm:py-28"
    >
      {/* subtle grid overlay */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />
      <div
        aria-hidden
        className="absolute -left-40 top-1/3 h-96 w-96 rounded-full opacity-20 blur-3xl"
        style={{ background: "radial-gradient(circle, hsl(42 60% 55%) 0%, transparent 70%)" }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Key Achievements"
          title="Outcomes that define a senior accountant"
          description="Measurable results across compliance track record, financial finalisation, audit readiness, and stakeholder coordination."
          light
        />

        <StaggerGroup className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3" stagger={0.08}>
          {achievements.map((a, idx) => (
            <motion.article
              key={a.title}
              variants={staggerItem}
              className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-primary-foreground/12 bg-primary-foreground/[0.04] p-6 backdrop-blur-sm transition hover:border-accent/40 hover:bg-primary-foreground/[0.07]"
            >
              <span className="absolute right-4 top-4 font-serif text-5xl font-bold text-accent/15">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-accent/15 text-accent ring-1 ring-accent/25 transition group-hover:bg-accent group-hover:text-accent-foreground">
                <a.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-5 font-serif text-lg font-semibold leading-snug text-primary-foreground">
                {a.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-primary-foreground/70">
                {a.description}
              </p>
              <span className="mt-auto block h-px w-0 bg-accent transition-all duration-500 group-hover:w-full" />
            </motion.article>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
