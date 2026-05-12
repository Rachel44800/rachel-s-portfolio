import { Section } from "./Section";

type Group = {
  title: string;
  subgroups?: { label: string; items: string[] }[];
  items?: string[];
};

const groups: Group[] = [
  {
    title: "Programming & Data Analysis",
    items: [
      "Python",
      "Pandas",
      "Data Cleaning",
      "Exploratory Data Analysis (EDA)",
      "Jupyter Notebook",
    ],
  },
  {
    title: "Databases & Business Intelligence",
    items: [
      "PostgreSQL",
      "SQL Queries",
      "Data Aggregation",
      "Filtering & Joins",
      "Business Data Analysis",
      "Tableau",
      "Interactive Dashboards",
      "KPI Design",
      "Dashboard Layout Design",
      "Business Reporting",
      "Data Storytelling",
    ],
  },
  {
    title: "Full Stack Development",
    subgroups: [
      {
        label: "Frontend",
        items: ["React", "HTML", "CSS", "Bootstrap", "Responsive Design"],
      },
      {
        label: "Backend",
        items: ["Django", "REST APIs", "Business Logic Development"],
      },
    ],
  },
  {
    title: "Tools & Platforms",
    items: [
      "Git",
      "GitHub",
      "Postman",
      "Jira",
      "ClickUp",
      "Render",
      "Vercel",
      "Supabase",
    ],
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
      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        {groups.map((g) => (
          <div key={g.title}>
            <h3 className="font-display text-sm font-semibold uppercase tracking-[0.14em] text-primary">
              {g.title}
            </h3>
            {g.items && (
              <ul className="mt-4 space-y-2 text-sm text-foreground/85">
                {g.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            )}
            {g.subgroups && (
              <div className="mt-4 space-y-5">
                {g.subgroups.map((sg) => (
                  <div key={sg.label}>
                    <div className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
                      {sg.label}
                    </div>
                    <ul className="mt-2 space-y-2 text-sm text-foreground/85">
                      {sg.items.map((it) => (
                        <li key={it}>{it}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </Section>
  );
}
