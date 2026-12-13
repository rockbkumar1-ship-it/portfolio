import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  ArrowDown,
  Download,
  Calculator,
  ShieldCheck,
  FileCheck2,
  TrendingUp,
} from "lucide-react";
import { profile } from "./data";
import { Counter } from "./counter";
import { useAutoDownloadResume } from "./use-auto-download-resume";
// import { emailClick, mailtoUrl } from "@/lib/email";
import { emailClick, mailtoUrl } from "@/lib/email";

const heroHighlights = [
  { icon: Calculator, label: "Tally Prime Expert" },
  { icon: ShieldCheck, label: "GST & TDS Compliance" },
  { icon: FileCheck2, label: "Audit-Ready Reporting" },
  { icon: TrendingUp, label: "P&L and Balance Sheet" },
];

export function Hero() {
  // Auto-download the resume PDF once per browser session when the
  // portfolio is first opened.
  useAutoDownloadResume();

  return (
    <section
      id="hero"
      className="relative isolate overflow-hidden bg-navy-gradient text-primary-foreground"
    >
      {/* decorative grid overlay */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />
      {/* gold radial glow */}
      <div
        aria-hidden
        className="absolute -right-32 -top-32 h-96 w-96 rounded-full opacity-30 blur-3xl"
        style={{ background: "radial-gradient(circle, hsl(42 60% 55%) 0%, transparent 70%)" }}
      />
      <div
        aria-hidden
        className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full opacity-20 blur-3xl"
        style={{ background: "radial-gradient(circle, hsl(42 55% 50%) 0%, transparent 70%)" }}
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-32 sm:px-6 sm:pt-36 lg:px-8 lg:pb-28 lg:pt-44">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          {/* Left — copy */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3.5 py-1.5 text-xs font-medium tracking-wide text-accent"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              Available for Senior Accountant roles
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl"
            >
              {profile.name}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 font-serif text-xl italic text-accent sm:text-2xl"
            >
              {profile.title}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-xl text-base leading-relaxed text-primary-foreground/75 sm:text-lg"
            >
              {profile.tagline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-sm text-primary-foreground/80"
            >
              <a
                href={mailtoUrl(profile.email)}
                onClick={(e) => emailClick(e, profile.email)}
                className="inline-flex items-center gap-2 transition hover:text-accent"
              >
                <Mail className="h-4 w-4 text-accent" />
                {profile.email}
              </a>
              <a
                href={`tel:${profile.phoneHref}`}
                className="inline-flex items-center gap-2 transition hover:text-accent"
              >
                <Phone className="h-4 w-4 text-accent" />
                {profile.phone}
              </a>
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-accent" />
                {profile.locationShort}
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById("contact")
                    ?.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
                className="inline-flex h-11 items-center gap-2 rounded-md bg-accent px-6 text-sm font-semibold text-accent-foreground shadow-lg shadow-accent/20 transition hover:bg-accent/90 hover:shadow-accent/30"
              >
                Hire / Contact Me
              </a>
              <a
                href={profile.resumeUrl}
                download={profile.resumeFilename}
                className="inline-flex h-11 items-center gap-2 rounded-md border border-accent/50 bg-accent/10 px-6 text-sm font-semibold text-accent transition hover:bg-accent hover:text-accent-foreground"
              >
                <Download className="h-4 w-4" />
                Download CV
              </a>
              <a
                href="#experience"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById("experience")
                    ?.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
                className="inline-flex h-11 items-center gap-2 rounded-md border border-primary-foreground/25 px-6 text-sm font-semibold text-primary-foreground transition hover:border-accent hover:text-accent"
              >
                View Experience
                <ArrowDown className="h-4 w-4" />
              </a>
            </motion.div>
          </div>

          {/* Right — profile photo card with highlights */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-md"
          >
            <div className="relative overflow-hidden rounded-2xl border border-accent/30 bg-primary-foreground/[0.04] backdrop-blur-sm">
              <div className="absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-accent to-transparent" />

              {/* Profile photo — 1:1 square crop, displays clean on all screens */}
              <div className="relative aspect-square w-full overflow-hidden">
                <img
                  src="/ayush-profile-square.jpg"
                  alt={`${profile.name} — ${profile.title} at his office desk`}
                  className="h-full w-full object-cover object-top"
                />
                {/* gradient scrim for legibility of the caption */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/30 to-transparent" />

                {/* caption overlay */}
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <div className="font-serif text-xl font-semibold text-primary-foreground">
                    {profile.name}
                  </div>
                  <div className="text-sm text-accent">{profile.title}</div>
                  <div className="mt-1 text-[11px] uppercase tracking-[0.18em] text-primary-foreground/70">
                    Pune · Maharashtra
                  </div>
                </div>

                {/* gold corner accents */}
                <div className="absolute left-3 top-3 h-6 w-6 border-l-2 border-t-2 border-accent/70" />
                <div className="absolute right-3 top-3 h-6 w-6 border-r-2 border-t-2 border-accent/70" />
              </div>

              {/* highlights strip */}
              <div className="border-t border-primary-foreground/10 bg-primary-foreground/[0.03] p-5">
                <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5">
                  {heroHighlights.map((h) => (
                    <li
                      key={h.label}
                      className="flex items-center gap-2 text-xs text-primary-foreground/85"
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-accent/10 text-accent">
                        <h.icon className="h-3.5 w-3.5" />
                      </span>
                      {h.label}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Stats strip */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-primary-foreground/15 bg-primary-foreground/[0.04] lg:grid-cols-4"
        >
          {[
            { value: 4, suffix: "+", label: "Years Experience" },
            { value: 4, suffix: "", label: "Organisations Served" },
            { value: 0, suffix: "", label: "GST / TDS Penalties" },
            { value: 3, suffix: "", label: "Languages Known" },
          ].map((s) => (
            <div
              key={s.label}
              className="bg-primary/40 px-6 py-6 text-center backdrop-blur-sm"
            >
              <div className="font-serif text-4xl font-bold text-accent sm:text-5xl">
                <Counter value={s.value} suffix={s.suffix} />
              </div>
              <div className="mt-1.5 text-xs uppercase tracking-[0.18em] text-primary-foreground/70">
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}