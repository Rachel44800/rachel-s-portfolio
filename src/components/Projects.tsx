import { Section } from "./Section";
import { ArrowUpRight, BarChart3, Boxes, ExternalLink } from "lucide-react";
import retailDashboard from "@/assets/retail-sales-dashboard.png";

type Project = {
  title: string;
  kind: "Featured" | "Data Analytics";
  tag: "dev" | "data";
  blurb: string;
  bullets: string[];
  stack: string[];
  url?: string;
  image?: string;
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
    title: "Retail Sales Performance Dashboard",
    kind: "Data Analytics",
    tag: "data",
    blurb:
      "Interactive Tableau dashboard analyzing sales, profit, and revenue trends across categories, regions, and products.",
    bullets: [
      "Built an interactive Tableau dashboard tracking $2.29M in total sales and $285K profit across 37K+ orders.",
      "Visualized sales performance by category (Technology, Furniture, Office Supplies) and profit by region.",
      "Surfaced monthly sales trends to highlight seasonality and revenue spikes.",
      "Ranked top-performing products to inform inventory and merchandising decisions.",
    ],
    stack: ["Tableau", "Data Visualization", "KPI Dashboards", "Sales Analytics"],
    url: "https://public.tableau.com/views/RETAILSALESPERFORMANCEDASHBOARD_17785725078370/RETAILSALESPERFORMANCEDASHBOARD",
    image: retailDashboard,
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
      : "text-primary border-primary/40";

  const Icon = project.tag === "data" ? BarChart3 : Boxes;

  const Wrapper: React.ElementType = project.url ? "a" : "article";
  const wrapperProps = project.url
    ? { href: project.url, target: "_blank", rel: "noreferrer" }
    : {};

  return (
    <Wrapper
      {...wrapperProps}
      className={`group relative flex flex-col overflow-hidden rounded-xl border border-border bg-surface/40 transition-all hover:bg-surface-elevated ${
        project.url ? "hover:border-primary/40 hover:shadow-glow" : ""
      } ${featured ? "lg:col-span-2" : ""}`}
    >
      {project.image && (
        <div className="relative aspect-[16/9] overflow-hidden border-b border-border/60 bg-gradient-to-br from-primary/5 via-background to-data/10">
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute right-3 top-3 rounded-md bg-background/80 p-1.5 opacity-0 backdrop-blur transition-opacity group-hover:opacity-100">
            <ExternalLink className="h-4 w-4 text-foreground" />
          </div>
        </div>
      )}

      <div className="flex flex-1 flex-col p-7">
        <div className="flex items-center justify-between gap-4">
          <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider ${accent}`}>
            <Icon className="h-3 w-3" /> {project.kind}
          </span>
          {project.url && (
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
      </div>
    </Wrapper>
  );
}
