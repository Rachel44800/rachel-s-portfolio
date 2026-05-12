import { Section } from "./Section";
import { ExternalLink } from "lucide-react";
import dataAnalyticsEssentials from "@/assets/Data Analytics Essentials.png";
import dataAnalyticsWithAi from "@/assets/Data Analytics with AI.jpg";
import pythonSololearn from "@/assets/python sololearn.png";
import htmlSololearn from "@/assets/html sololearn.png";
import sqlSololearn from "@/assets/sql sololearn.png";

type Cert = {
  id: string;
  name: string;
  issuer: string;
  date: string;
  description: string;
  url: string;
  image: string;
};

const certificates: Cert[] = [
  {
    id: "cisco-data-analytics-essentials",
    name: "Data Analytics Essentials",
    issuer: "Cisco",
    date: "Feb 2026",
    description:
      "Broad understanding of how the data analytics process creates value from data; data characteristics, formats, acquisition, and transformation; analysis with basic statistics and preparation; hands-on work in Excel, SQL, Tableau, and related tools.",
    url: "https://www.credly.com/badges/1c5679b6-abde-40f1-9e05-250106d7a054/public_url",
    image: dataAnalyticsEssentials,
  },
  {
    id: "sololearn-data-analytics-ai",
    name: "Data Analytics with AI",
    issuer: "Sololearn",
    date: "Feb 2026",
    description:
      "Foundational data analysis, interpretation, and visualization with AI tools and techniques to manage and analyze data, derive insights, and support data-driven decisions.",
    url: "https://www.sololearn.com/certificates/CC-GW8VQ4VW",
    image: dataAnalyticsWithAi,
  },
  {
    id: "sololearn-python",
    name: "Introduction to Programming Using Python",
    issuer: "Sololearn",
    date: "Feb 2023",
    description:
      "Core Python programming: syntax, control flow, functions, and practical coding fundamentals.",
    url: "https://www.sololearn.com/certificates/CT-JKZGZNOJ",
    image: pythonSololearn,
  },
  {
    id: "sololearn-html5-js-css3",
    name: "Programming in HTML5 with JavaScript and CSS3",
    issuer: "Sololearn",
    date: "Feb 2023",
    description:
      "Web development foundations: semantic HTML5, JavaScript interactivity, and CSS3 layout and styling.",
    url: "https://www.sololearn.com/certificates/CT-RZ9NUPXY",
    image: htmlSololearn,
  },
  {
    id: "sololearn-sql",
    name: "Developing SQL Databases",
    issuer: "Sololearn",
    date: "Dec 2022",
    description:
      "Relational databases, SQL querying, and essential practices for developing and working with database-backed systems.",
    url: "https://www.sololearn.com/certificates/CT-KO9FREJF",
    image: sqlSololearn,
  },
];

export function Certificates() {
  return (
    <Section id="certificates" eyebrow="Achievements" title="Certificates & badges.">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {certificates.map((c) => (
          <a
            key={c.id}
            href={c.url}
            target="_blank"
            rel="noreferrer"
            className="group flex flex-col overflow-hidden rounded-xl border border-border bg-surface/40 transition-all hover:border-primary/40 hover:bg-surface-elevated hover:shadow-glow"
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-primary/10 via-background to-data/10">
              <img
                src={c.image}
                alt={c.name}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute right-3 top-3 rounded-md bg-background/80 p-1.5 opacity-0 backdrop-blur transition-opacity group-hover:opacity-100">
                <ExternalLink className="h-4 w-4 text-foreground" />
              </div>
            </div>
            <div className="flex flex-1 flex-col gap-2 p-5">
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="font-semibold leading-snug text-foreground">{c.name}</h3>
                <span className="font-mono text-xs text-muted-foreground">{c.date}</span>
              </div>
              <p className="text-sm text-primary">{c.issuer}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{c.description}</p>
            </div>
          </a>
        ))}
      </div>
    </Section>
  );
}
