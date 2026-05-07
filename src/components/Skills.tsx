import { Section } from "./Section";
import { Cloud, Code2, Database, LineChart, Wrench } from "lucide-react";
import type { LucideIcon } from "lucide-react";

const groups: { title: string; icon: LucideIcon; tone: "dev" | "data"; items: string[] }[] = [
  {
    title: "Core Development",
    icon: Code2,
    tone: "dev",
    items: ["Python (Django)", "JavaScript (ES6+)", "React", "REST APIs", "Backend Development"],
  },
  {
    title: "Data & Analytics",
    icon: LineChart,
    tone: "data",
    items: [
      "Python (Pandas, NumPy)",
      "Data Cleaning & Transformation",
      "Exploratory Data Analysis",
      "SQL for Data Analysis",
      "Data Visualization (Matplotlib)",
    ],
  },
  {
    title: "Databases",
    icon: Database,
    tone: "dev",
    items: ["PostgreSQL", "MySQL", "Supabase"],
  },
  {
    title: "Tools & Platforms",
    icon: Wrench,
    tone: "dev",
    items: ["GitHub", "Postman", "Jira", "ClickUp", "Sentry", "UptimeRobot"],
  },
  {
    title: "Deployment",
    icon: Cloud,
    tone: "dev",
    items: ["Vercel", "Render", "Domain Hosting (Truehost)"],
  },
];

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title="Tools I reach for."
      description="Two sides of one stack — engineering systems people rely on, and analyzing the data they produce."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {groups.map((g) => {
          const Icon = g.icon;
          const accent = g.tone === "data" ? "text-data" : "text-primary";
          return (
            <div key={g.title} className="rounded-xl border border-border bg-surface/40 p-6">
              <div className="flex items-center gap-2.5">
                <span className={`grid h-8 w-8 place-items-center rounded-md bg-secondary ${accent}`}>
                  <Icon className="h-4 w-4" />
                </span>
                <h3 className="font-display text-base font-semibold">{g.title}</h3>
              </div>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {g.items.map((it) => (
                  <li
                    key={it}
                    className="rounded-md border border-border/70 bg-background/60 px-2.5 py-1 font-mono text-xs text-foreground/85"
                  >
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
