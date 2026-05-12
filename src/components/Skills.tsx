import { Section } from "./Section";
import {
  Code2,
  Database,
  BarChart3,
  Filter,
  GitBranch,
  Layers,
  LineChart,
  Network,
  Notebook,
  Palette,
  Server,
  Settings2,
  Sparkles,
  Table,
  Workflow,
  Boxes,
  Globe,
  Cloud,
  GitMerge,
  Send,
  Trello,
  ListChecks,
  Rocket,
  Triangle,
  CloudCog,
  FileCode2,
  Braces,
  Wand2,
  PieChart,
  type LucideIcon,
} from "lucide-react";

type Item = { name: string; icon: LucideIcon };
type Group = {
  title: string;
  subgroups?: { label: string; items: Item[] }[];
  items?: Item[];
};

const groups: Group[] = [
  {
    title: "Programming & Data Analysis",
    items: [
      { name: "Python", icon: Code2 },
      { name: "Pandas", icon: Table },
      { name: "Data Cleaning", icon: Wand2 },
      { name: "Exploratory Data Analysis (EDA)", icon: LineChart },
      { name: "Jupyter Notebook", icon: Notebook },
    ],
  },
  {
    title: "Databases & Business Intelligence",
    items: [
      { name: "PostgreSQL", icon: Database },
      { name: "SQL Queries", icon: Braces },
      { name: "Data Aggregation", icon: Layers },
      { name: "Filtering & Joins", icon: Filter },
      { name: "Business Data Analysis", icon: BarChart3 },
      { name: "Tableau", icon: PieChart },
      { name: "Interactive Dashboards", icon: Sparkles },
      { name: "KPI Design", icon: LineChart },
      { name: "Dashboard Layout Design", icon: Palette },
      { name: "Business Reporting", icon: FileCode2 },
      { name: "Data Storytelling", icon: Workflow },
    ],
  },
  {
    title: "Full Stack Development",
    subgroups: [
      {
        label: "Frontend",
        items: [
          { name: "React", icon: Boxes },
          { name: "HTML", icon: Globe },
          { name: "CSS", icon: Palette },
          { name: "Bootstrap", icon: Layers },
          { name: "Responsive Design", icon: Network },
        ],
      },
      {
        label: "Backend",
        items: [
          { name: "Django", icon: Server },
          { name: "REST APIs", icon: Cloud },
          { name: "Business Logic Development", icon: Workflow },
        ],
      },
    ],
  },
  {
    title: "Tools & Platforms",
    items: [
      { name: "Git", icon: GitBranch },
      { name: "GitHub", icon: GitMerge },
      { name: "Postman", icon: Send },
      { name: "Jira", icon: Trello },
      { name: "ClickUp", icon: ListChecks },
      { name: "Render", icon: Rocket },
      { name: "Vercel", icon: Triangle },
      { name: "Supabase", icon: CloudCog },
      { name: "Settings", icon: Settings2 },
    ],
  },
];

function SkillList({ items }: { items: Item[] }) {
  return (
    <ul className="mt-4 space-y-2.5 text-sm text-foreground/85">
      {items.map(({ name, icon: Icon }) => (
        <li key={name} className="flex items-center gap-2.5">
          <Icon className="h-4 w-4 shrink-0 text-primary" strokeWidth={1.75} />
          <span>{name}</span>
        </li>
      ))}
    </ul>
  );
}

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
            {g.items && <SkillList items={g.items} />}
            {g.subgroups && (
              <div className="mt-4 space-y-5">
                {g.subgroups.map((sg) => (
                  <div key={sg.label}>
                    <div className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
                      {sg.label}
                    </div>
                    <SkillList items={sg.items} />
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
