import { useState } from "react";
import { Mail, MapPin, Phone, Github, Linkedin, Send } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { profile } from "@/data/portfolioData";

type Errors = Partial<Record<"name" | "email" | "subject" | "message", string>>;

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): Errors => {
    const e: Errors = {};
    if (!form.name.trim()) e.name = "Please enter your name.";
    else if (form.name.trim().length > 100) e.name = "Name is too long.";
    if (!form.email.trim()) e.email = "Please enter your email.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Enter a valid email.";
    if (!form.subject.trim()) e.subject = "Please add a subject.";
    if (!form.message.trim()) e.message = "Please write a message.";
    else if (form.message.trim().length > 2000) e.message = "Message is too long.";
    return e;
  };

  const onSubmit = (ev: React.FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const v = validate();
    setErrors(v);
    if (Object.keys(v).length > 0) return;
    const body = encodeURIComponent(
      `Hi Shashank,\n\n${form.message}\n\n— ${form.name} (${form.email})`,
    );
    const subject = encodeURIComponent(form.subject);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  const fieldClass = (has: boolean) =>
    `w-full rounded-lg border bg-background px-3 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground ${
      has ? "border-red-500 focus:border-red-500" : "border-border focus:border-[var(--color-primary)]"
    }`;

  return (
    <section id="contact" aria-labelledby="contact-heading" className="section-y">
      <div className="container-page grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div className="flex flex-col gap-8">
          <SectionHeading
            eyebrow="Contact"
            title="Let's build something useful."
            description="I am currently open to junior software engineering, frontend and React development opportunities. Feel free to reach out about roles, internships, collaborations or technology projects."
          />
          <ul className="flex flex-col gap-3 text-sm">
            <li className="flex items-start gap-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-primary-soft text-[var(--color-accent-foreground)]">
                <Mail className="h-4 w-4" aria-hidden />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Email</p>
                <a href={`mailto:${profile.email}`} className="break-all font-medium text-foreground hover:text-[var(--color-primary)]">
                  {profile.email}
                </a>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-primary-soft text-[var(--color-accent-foreground)]">
                <Phone className="h-4 w-4" aria-hidden />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Phone</p>
                <a href={`tel:${profile.phone.replace(/\s/g, "")}`} className="font-medium text-foreground hover:text-[var(--color-primary)]">
                  {profile.phone}
                </a>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-primary-soft text-[var(--color-accent-foreground)]">
                <MapPin className="h-4 w-4" aria-hidden />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Location</p>
                <p className="font-medium text-foreground">{profile.location}</p>
              </div>
            </li>
          </ul>
          <div className="flex flex-wrap gap-3">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground hover:bg-muted"
            >
              <Github className="h-4 w-4" aria-hidden /> GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground hover:bg-muted"
            >
              <Linkedin className="h-4 w-4" aria-hidden /> LinkedIn
            </a>
          </div>
        </div>

        <form
          onSubmit={onSubmit}
          noValidate
          aria-describedby="contact-note"
          className="card-surface flex flex-col gap-4 p-6 md:p-8"
        >
          <div id="contact-heading" className="sr-only">Contact form</div>
          <p id="contact-note" className="rounded-md border border-border bg-muted px-3 py-2 text-xs text-muted-foreground">
            Frontend demonstration — submitting opens your email client with the message pre-filled.
          </p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="name" className="text-xs font-semibold text-foreground">Name</label>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? "name-error" : undefined}
                className={fieldClass(!!errors.name)}
              />
              {errors.name && <span id="name-error" className="text-xs text-red-500">{errors.name}</span>}
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="email" className="text-xs font-semibold text-foreground">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? "email-error" : undefined}
                className={fieldClass(!!errors.email)}
              />
              {errors.email && <span id="email-error" className="text-xs text-red-500">{errors.email}</span>}
            </div>
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="subject" className="text-xs font-semibold text-foreground">Subject</label>
            <input
              id="subject"
              name="subject"
              type="text"
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
              aria-invalid={!!errors.subject}
              aria-describedby={errors.subject ? "subject-error" : undefined}
              className={fieldClass(!!errors.subject)}
            />
            {errors.subject && <span id="subject-error" className="text-xs text-red-500">{errors.subject}</span>}
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="message" className="text-xs font-semibold text-foreground">Message</label>
            <textarea
              id="message"
              name="message"
              rows={5}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              aria-invalid={!!errors.message}
              aria-describedby={errors.message ? "message-error" : undefined}
              className={`${fieldClass(!!errors.message)} resize-y`}
            />
            {errors.message && <span id="message-error" className="text-xs text-red-500">{errors.message}</span>}
          </div>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition-all hover:opacity-90"
          >
            <Send className="h-4 w-4" aria-hidden /> Send Message
          </button>
          {submitted && (
            <p role="status" className="text-xs text-muted-foreground">
              Your email client should now be open with the message ready to send.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
