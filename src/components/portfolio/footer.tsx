import { ArrowUp, Mail, Phone, MapPin, Linkedin, MessageCircle } from "lucide-react";
import { profile, navLinks } from "./data";
// import { emailClick, mailtoUrl } from "@/lib/email";
import { emailClick, mailtoUrl } from "@/lib/email";

export function Footer() {
  const scrollTop = () =>
    window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative mt-auto border-t border-border bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-[1.5fr_1fr_1fr]">
          {/* Brand block */}
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-md bg-accent font-serif text-base font-bold text-accent-foreground">
                {profile.initials}
              </span>
              <div className="leading-tight">
                <div className="font-serif text-lg font-semibold">{profile.name}</div>
                <div className="text-xs uppercase tracking-[0.18em] text-accent">
                  {profile.title}
                </div>
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-primary-foreground/70">
              {profile.tagline}
            </p>
            <div className="mt-5 flex items-center gap-3">
              {/* Email → opens the default mail app */}
              <a
                href={mailtoUrl(profile.email)}
                onClick={(e) => emailClick(e, profile.email)}
                aria-label="Send an email"
                title="Email"
                className="flex h-10 w-10 items-center justify-center rounded-md border border-primary-foreground/15 text-primary-foreground/80 transition hover:border-accent hover:text-accent"
              >
                <Mail className="h-4 w-4" />
              </a>
              {/* Phone → opens the phone dialer */}
              <a
                href={`tel:${profile.phoneHref}`}
                aria-label="Call"
                title="Call"
                className="flex h-10 w-10 items-center justify-center rounded-md border border-primary-foreground/15 text-primary-foreground/80 transition hover:border-accent hover:text-accent"
              >
                <Phone className="h-4 w-4" />
              </a>
              {/* WhatsApp → opens a chat with a pre-filled message */}
              <a
                href={profile.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                title="WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-md border border-primary-foreground/15 text-primary-foreground/80 transition hover:border-accent hover:text-accent"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
              {/* LinkedIn → opens the profile in a new tab */}
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                title="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-md border border-primary-foreground/15 text-primary-foreground/80 transition hover:border-accent hover:text-accent"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Nav */}
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              Navigate
            </div>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-sm text-primary-foreground/75 transition hover:text-accent"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact details */}
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              Contact
            </div>
            <ul className="mt-4 space-y-3 text-sm text-primary-foreground/75">
              <li className="flex items-start gap-2">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent/80" />
                <a
                  href={mailtoUrl(profile.email)}
                  onClick={(e) => emailClick(e, profile.email)}
                  className="break-all transition hover:text-accent"
                >
                  {profile.email}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent/80" />
                <a
                  href={`tel:${profile.phoneHref}`}
                  className="transition hover:text-accent"
                >
                  {profile.phone}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent/80" />
                <span>{profile.location}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-primary-foreground/12 pt-6 sm:flex-row">
          <p className="text-xs text-primary-foreground/60">
            © {new Date().getFullYear()} {profile.name}. All rights reserved. · Built with React, Tailwind CSS & Framer Motion.
          </p>
          <button
            type="button"
            onClick={scrollTop}
            className="inline-flex h-9 items-center gap-2 rounded-md border border-primary-foreground/15 px-4 text-xs font-medium text-primary-foreground/80 transition hover:border-accent hover:text-accent"
          >
            Back to Top
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}