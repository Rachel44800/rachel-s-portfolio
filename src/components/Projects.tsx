import { Section } from "./Section";
import { ArrowUpRight, BarChart3, Boxes, Hourglass } from "lucide-react";

type Project = {
  title: string;
  kind: "Featured" | "Data Analytics" | "In Progress";
  tag: "dev" | "data" | "soon";
  blurb: string;
  bullets: string[];
  stack: string[];
};

const projects: Project[] = [
  {
    title: "Full Stack E-Commerce System with Payment Workflow",
    kind: "Featured",
    tag: "dev",
    blurb:
      "End-to-end e-commerce platform with a real payment verification workflow.",
    bullets: [
      "Built a full-stack e-commerce platform using React and Django.",
      "Implemented order lifecycle: order → payment → verification → shipping.",
      "Designed payment verification using proof-of-payment uploads.",
      "PostgreSQL data model for products, users, and orders.",
      "Deployed on Vercel (frontend) and Render (backend).",
    ],
    stack: ["React", "Django", "PostgreSQL", "Vercel", "Render"],
  },
  {
    title: "Customer Demographics & Behavior Analysis",
    kind: "Data Analytics",
    tag: "data",
    blurb:
      "Exploratory analysis turning a raw customer dataset into segmentation insight.",
    bullets: [
      "Cleaned and analyzed a customer dataset using Python and Pandas.",
      "Performed exploratory data analysis (EDA) across age, gender and city.",
      "Created visualizations with Matplotlib to surface distribution patterns.",
      "Identified customer segmentation patterns informing targeting decisions.",
    ],
    stack: ["Python", "Pandas", "NumPy", "Matplotlib", "Jupyter"],
  },
  {
    title: "Sales & Revenue Analysis",
    kind: "In Progress",
    tag: "soon",
    blurb:
      "Upcoming project: revenue trend analysis and KPI dashboarding from sales data.",
    bullets: [
      "Trend analysis across product categories and time.",
      "SQL-driven aggregation pipelines.",
      "Dashboarding to communicate findings to non-technical stakeholders.",
    ],
    stack: ["SQL", "Python", "Pandas", "Visualization"],
  },
];

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Selected Work"
      title="Projects across full stack and data."
      description="A balance of production systems and analytical work — the same problem-solving applied to two sides of the stack."
    >
      <div className="grid gap-6 lg:grid-cols-2">
        {projects.map((p, i) => (
          <ProjectCard key={p.title} project={p} featured={i === 0} />
        ))}
      </div>
    </Section>
  );
}

function ProjectCard({ project, featured }: { project: Project; featured?: boolean }) {
  const accent =
    project.tag === "data"
      ? "text-data border-data/40"
      : project.tag === "soon"
        ? "text-muted-foreground border-border"
        : "text-primary border-primary/40";

  const Icon =
    project.tag === "data" ? BarChart3 : project.tag === "soon" ? Hourglass : Boxes;

  return (
    <article
      className={`group relative flex flex-col rounded-xl border border-border bg-surface/40 p-7 transition-all hover:bg-surface-elevated ${
        featured ? "lg:col-span-2" : ""
      }`}
    >
      <div className="flex items-center justify-between gap-4">
        <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider ${accent}`}>
          <Icon className="h-3 w-3" /> {project.kind}
        </span>
        {project.tag !== "soon" && (
          <ArrowUpRight className="h-5 w-5 text-muted-foreground opacity-0 transition-all group-hover:opacity-100 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        )}
      </div>

      <h3 className="mt-5 text-xl font-semibold leading-snug sm:text-2xl">{project.title}</h3>
      <p className="mt-2 text-muted-foreground">{project.blurb}</p>

      <ul className="mt-5 space-y-2 text-sm text-foreground/85">
        {project.bullets.map((b) => (
          <li key={b} className="flex gap-2.5">
            <span className={`mt-2 h-1 w-1 shrink-0 rounded-full ${project.tag === "data" ? "bg-data" : "bg-primary"}`} />
            <span className="leading-relaxed">{b}</span>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-wrap gap-1.5 border-t border-border/60 pt-5">
        {project.stack.map((s) => (
          <span key={s} className="rounded-md bg-secondary px-2 py-0.5 font-mono text-[11px] text-secondary-foreground">
            {s}
          </span>
        ))}
      </div>
    </article>
  );
}
