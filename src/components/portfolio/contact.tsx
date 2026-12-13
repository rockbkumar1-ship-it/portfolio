import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, CheckCircle2, Calendar, Download } from "lucide-react";
import { SectionHeading } from "./section-heading";
import { Reveal } from "./reveal";
import { profile } from "./data";
import { useToast } from "@/hooks/use-toast";
import { emailClick, mailtoUrl, openEmail } from "@/lib/email";
// import { emailClick,mailtoUrl } from "@/lib/email";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const initial: FormState = { name: "", email: "", subject: "", message: "" };

export function Contact() {
  const [form, setForm] = useState<FormState>(initial);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const { toast } = useToast();

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast({
        title: "Please complete the form",
        description: "Name, email, and message are required.",
        variant: "destructive",
      });
      return;
    }
    setSending(true);

    const subject = form.subject || `Portfolio enquiry from ${form.name}`;
    const body = [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      "",
      "Message:",
      form.message,
    ].join("\n");

    // Open immediately (inside the click) so browsers don't block the new tab
    openEmail(profile.email, subject, body);

    setTimeout(() => {
      setSending(false);
      setSent(true);
      toast({
        title: "Opening your email…",
        description: `A draft email to ${profile.name} has been prepared. Hit send to deliver it.`,
      });
      setForm(initial);
      setTimeout(() => setSent(false), 5000);
    }, 700);
  };

  const contactCards = [
    {
      icon: Mail,
      label: "Email",
      value: profile.email,
      href: mailtoUrl(profile.email),
      isEmail: true,
    },
    {
      icon: Phone,
      label: "Phone",
      value: profile.phone,
      href: `tel:${profile.phoneHref}`,
    },
    {
      icon: MapPin,
      label: "Location",
      value: profile.location,
      href: undefined,
    },
    {
      icon: Calendar,
      label: "Date of Birth",
      value: profile.dob,
      href: undefined,
    },
  ];

  return (
    <section id="contact" className="relative bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Get in Touch"
          title="Let's talk about your accounting needs"
          description="Whether you're a recruiter shortlisting senior accountant candidates, a CA firm looking for compliance support, or an SME needing an in-house accountant — I'd be glad to connect."
        />

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10">
          {/* Contact info cards */}
          <Reveal direction="up">
            <div className="grid h-full grid-cols-1 gap-4 sm:grid-cols-2">
              {contactCards.map((c) => {
                const Inner = (
                  <div className="group flex h-full flex-col gap-3 rounded-xl border border-border bg-card p-5 shadow-sm transition hover:border-accent/40 hover:shadow-md">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/15 text-accent transition group-hover:bg-accent group-hover:text-accent-foreground">
                      <c.icon className="h-5 w-5" />
                    </span>
                    <div>
                      <div className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                        {c.label}
                      </div>
                      <div className="mt-1 text-sm font-medium leading-snug text-primary break-words">
                        {c.value}
                      </div>
                    </div>
                  </div>
                );
                return c.href ? (
                  <a
                    key={c.label}
                    href={c.href}
                    onClick={
                      "isEmail" in c && c.isEmail
                        ? (e) => emailClick(e, profile.email)
                        : undefined
                    }
                    className="block h-full"
                  >
                    {Inner}
                  </a>
                ) : (
                  <div key={c.label} className="h-full">
                    {Inner}
                  </div>
                );
              })}

              <div className="rounded-xl border border-accent/30 bg-accent/[0.05] p-5 sm:col-span-2">
                <div className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-accent text-accent-foreground">
                    <CheckCircle2 className="h-4 w-4" />
                  </span>
                  <div className="flex-1">
                    <div className="text-sm font-semibold text-primary">
                      Currently available
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      Open to Senior Accountant / Junior Accountant roles across Pune and remote-friendly CA firms. Typical response time: within 24 hours.
                    </p>
                    <a
                      href={profile.resumeUrl}
                      download={profile.resumeFilename}
                      className="mt-3 inline-flex h-9 items-center gap-2 rounded-md bg-primary px-4 text-xs font-semibold text-primary-foreground transition hover:bg-primary/90"
                    >
                      <Download className="h-3.5 w-3.5" />
                      Download CV (PDF)
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Contact form */}
          <Reveal direction="up" delay={0.1}>
            <form
              onSubmit={onSubmit}
              className="flex h-full flex-col gap-4 rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8"
            >
              <div>
                <h3 className="font-serif text-xl font-semibold text-primary sm:text-2xl">
                  Send a message
                </h3>
                <div className="gold-divider mt-3" />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field
                  label="Your Name"
                  id="name"
                  value={form.name}
                  onChange={(v) => setForm({ ...form, name: v })}
                  placeholder="e.g. Priya Sharma"
                  required
                />
                <Field
                  label="Your Email"
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={(v) => setForm({ ...form, email: v })}
                  placeholder="you@company.com"
                  required
                />
              </div>

              <Field
                label="Subject"
                id="subject"
                value={form.subject}
                onChange={(v) => setForm({ ...form, subject: v })}
                placeholder="Senior Accountant opening at your firm"
              />

              <div className="flex flex-col gap-1.5">
                <label htmlFor="message" className="text-sm font-medium text-primary">
                  Message <span className="text-accent">*</span>
                </label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell me about the role, your firm, and what you're looking for…"
                  className="w-full resize-y rounded-md border border-input bg-background px-3.5 py-2.5 text-sm text-foreground shadow-sm transition placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1"
                />
              </div>

              <button
                type="submit"
                disabled={sending || sent}
                className="mt-2 inline-flex h-11 items-center justify-center gap-2 rounded-md bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-md transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {sent ? (
                  <>
                    <CheckCircle2 className="h-4 w-4" /> Draft ready
                  </>
                ) : sending ? (
                  <>
                    <motion.span
                      animate={{ rotate: 360 }}
                      transition={{ duration: 0.9, repeat: Infinity, ease: "linear" }}
                      className="inline-block h-4 w-4 rounded-full border-2 border-primary-foreground/30 border-t-primary-foreground"
                    />
                    Preparing…
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" /> Compose Message
                  </>
                )}
              </button>

              <p className="text-xs text-muted-foreground">
                Submitting opens a pre-filled email (Gmail on desktop, your mail app on phone) addressed to {profile.email}. No data is stored on this site.
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

interface FieldProps {
  label: string;
  id: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  required?: boolean;
}

function Field({ label, id, value, onChange, placeholder, type = "text", required }: FieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-primary">
        {label}
        {required ? <span className="text-accent"> *</span> : null}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        required={required}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="h-10 w-full rounded-md border border-input bg-background px-3.5 text-sm text-foreground shadow-sm transition placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1"
      />
    </div>
  );
}