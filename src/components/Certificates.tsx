import { Section } from "./Section";
import { Award, ExternalLink } from "lucide-react";

type Cert = {
  name: string;
  issuer: string;
  date: string;
  description: string;
  url: string;
  image?: string;
};

const certificates: Cert[] = [
  {
    name: "Add your certificate name",
    issuer: "Issuing Organization",
    date: "2024",
    description:
      "Short description of what this certification covers and the skills it validates.",
    url: "#",
  },
  {
    name: "Add your certificate name",
    issuer: "Issuing Organization",
    date: "2024",
    description:
      "Short description of what this certification covers and the skills it validates.",
    url: "#",
  },
  {
    name: "Add your certificate name",
    issuer: "Issuing Organization",
    date: "2024",
    description:
      "Short description of what this certification covers and the skills it validates.",
    url: "#",
  },
  {
    name: "Add your certificate name",
    issuer: "Issuing Organization",
    date: "2024",
    description:
      "Short description of what this certification covers and the skills it validates.",
    url: "#",
  },
  {
    name: "Add your certificate name",
    issuer: "Issuing Organization",
    date: "2024",
    description:
      "Short description of what this certification covers and the skills it validates.",
    url: "#",
  },
];

export function Certificates() {
  return (
    <Section
      id="certificates"
      eyebrow="Achievements"
      title="Certificates & badges."
      description="A collection of credentials I've earned along the way. Click any card to view the certificate or badge."
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {certificates.map((c) => (
          <a
            key={c.name}
            href={c.url}
            target="_blank"
            rel="noreferrer"
            className="group flex flex-col overflow-hidden rounded-xl border border-border bg-surface/40 transition-all hover:border-primary/40 hover:bg-surface-elevated hover:shadow-glow"
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-primary/10 via-background to-data/10">
              {c.image ? (
                <img
                  src={c.image}
                  alt={c.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center">
                  <Award className="h-16 w-16 text-primary/60" strokeWidth={1.2} />
                </div>
              )}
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
