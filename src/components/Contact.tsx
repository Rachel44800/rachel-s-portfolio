import { useState } from "react";
import { z } from "zod";
import { Section } from "./Section";
import { Github, Linkedin, Mail, Send } from "lucide-react";

const schema = z.object({
  name: z.string().trim().min(1, "Please add your name").max(100),
  email: z.string().trim().email("Please use a valid email").max(255),
  message: z.string().trim().min(10, "A short message helps").max(1000),
});

export function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const parsed = schema.safeParse(data);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Please check the form");
      return;
    }
    setStatus("sending");
    const subject = encodeURIComponent(`Portfolio inquiry from ${parsed.data.name}`);
    const body = encodeURIComponent(`${parsed.data.message}\n\n— ${parsed.data.name} (${parsed.data.email})`);
    window.location.href = `mailto:hello@example.com?subject=${subject}&body=${body}`;
    setStatus("sent");
  }

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Let's build something impactful together."
      description="Open to Full Stack Developer, Software Engineer, and Data/Systems Analyst roles. Drop me a line — I respond quickly."
    >
      <div className="grid gap-8 lg:grid-cols-5">
        <form onSubmit={handleSubmit} className="lg:col-span-3 space-y-4 rounded-xl border border-border bg-surface/40 p-6 sm:p-8">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field name="name" label="Name" placeholder="Jane Doe" />
            <Field name="email" label="Email" type="email" placeholder="jane@company.com" />
          </div>
          <div>
            <label className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-muted-foreground" htmlFor="message">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={6}
              maxLength={1000}
              placeholder="Tell me about the role or project…"
              className="w-full resize-y rounded-md border border-border bg-background/60 px-3.5 py-2.5 text-sm outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-primary focus:ring-2 focus:ring-primary/20"
              required
            />
          </div>
          {error && <p className="text-sm text-destructive">{error}</p>}
          {status === "sent" && <p className="text-sm text-data">Opening your email client…</p>}
          <button
            type="submit"
            disabled={status === "sending"}
            className="group inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-all hover:shadow-glow disabled:opacity-60"
          >
            <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            Send message
          </button>
        </form>

        <aside className="lg:col-span-2 space-y-3">
          <ContactLink
            icon={<Mail className="h-4 w-4" />}
            label="Email"
            value="hello@example.com"
            href="mailto:hello@example.com"
          />
          <ContactLink
            icon={<Github className="h-4 w-4" />}
            label="GitHub"
            value="github.com/rachel-madzunya"
            href="https://github.com"
          />
          <ContactLink
            icon={<Linkedin className="h-4 w-4" />}
            label="LinkedIn"
            value="linkedin.com/in/rachel-madzunya"
            href="https://linkedin.com"
          />
        </aside>
      </div>
    </Section>
  );
}

function Field({ name, label, type = "text", placeholder }: { name: string; label: string; type?: string; placeholder?: string }) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-muted-foreground">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        maxLength={255}
        className="w-full rounded-md border border-border bg-background/60 px-3.5 py-2.5 text-sm outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-primary focus:ring-2 focus:ring-primary/20"
        required
      />
    </div>
  );
}

function ContactLink({ icon, label, value, href }: { icon: React.ReactNode; label: string; value: string; href: string }) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel="noreferrer"
      className="group flex items-center justify-between rounded-xl border border-border bg-surface/40 px-5 py-4 transition-colors hover:bg-surface-elevated"
    >
      <div className="flex items-center gap-3">
        <span className="grid h-8 w-8 place-items-center rounded-md bg-secondary text-primary">{icon}</span>
        <div>
          <div className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">{label}</div>
          <div className="text-sm text-foreground">{value}</div>
        </div>
      </div>
      <span className="text-muted-foreground transition-colors group-hover:text-foreground">→</span>
    </a>
  );
}
