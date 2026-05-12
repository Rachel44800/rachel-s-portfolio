import { Link } from "@tanstack/react-router";
import { Github, Linkedin, Mail, Phone } from "lucide-react";

const nav = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#education", label: "Education" },
  { href: "#projects", label: "Projects" },
  { href: "#certificates", label: "Achievements" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 w-full bg-background/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link to="/" className="font-display text-base font-semibold tracking-tight">
          Rachel Madzunya
        </Link>
        <nav className="hidden items-center gap-7 md:flex">
          {nav.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {n.label}
            </a>
          ))}
        </nav>
        <a
          href="mailto:rachelmadzunya@gmail.com"
          className="hidden items-center gap-2 rounded-md bg-surface px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-surface-elevated md:inline-flex"
        >
          <Mail className="h-4 w-4" /> Get in touch
        </a>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 sm:flex-row">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Rachel Madzunya — Built with care.
        </p>
        <div className="flex items-center gap-4 text-muted-foreground">
          <a href="https://github.com/Rachel44800" target="_blank" rel="noreferrer" aria-label="GitHub" className="transition-colors hover:text-foreground">
            <Github className="h-5 w-5" />
          </a>
          <a href="https://www.linkedin.com/in/rachel-madzunya-aa639725b" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="transition-colors hover:text-foreground">
            <Linkedin className="h-5 w-5" />
          </a>
          <a href="mailto:rachelmadzunya@gmail.com" aria-label="Email" className="transition-colors hover:text-foreground">
            <Mail className="h-5 w-5" />
          </a>
          <a href="tel:+27712161743" aria-label="Phone" className="transition-colors hover:text-foreground">
            <Phone className="h-5 w-5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
