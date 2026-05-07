import { Section } from "./Section";

const bullets = [
  "Designed and built a funeral policy management system serving real customers and back-office staff.",
  "Implemented payment tracking and policy lifecycle logic — onboarding, monthly billing, lapse, reinstatement.",
  "Architected backend services in Django with PostgreSQL, including REST APIs consumed by the React frontend.",
  "Built responsive, accessible frontend interfaces for both customer and admin workflows.",
  "Worked Agile in Jira; collaborated with stakeholders to translate business requirements into technical solutions.",
  "Operated production reliably using Sentry for error tracking and UptimeRobot for uptime monitoring.",
];

export function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title="Where I'm building right now."
    >
      <div className="rounded-xl border border-border bg-surface/40 p-8">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h3 className="text-xl font-semibold">Full Stack Developer</h3>
            <p className="mt-1 text-primary">DK Africa Group</p>
          </div>
          <p className="font-mono text-sm text-muted-foreground">
            May 2024 — Present
          </p>
        </div>

        <ul className="mt-6 space-y-3 text-foreground/85">
          {bullets.map((b) => (
            <li key={b} className="flex gap-3">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
              <span className="leading-relaxed">{b}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap gap-2 border-t border-border/60 pt-6">
          {["Django", "Python", "React", "PostgreSQL", "REST APIs", "Jira", "Sentry", "UptimeRobot"].map(
            (t) => (
              <span key={t} className="rounded-md bg-secondary px-2.5 py-1 font-mono text-xs text-secondary-foreground">
                {t}
              </span>
            )
          )}
        </div>
      </div>
    </Section>
  );
}
