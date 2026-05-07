import { Section } from "./Section";

const items = [
  {
    title: "Bachelor of Information Technology in Business Systems",
    school: "IIE Rosebank College",
    year: "2023",
    description:
      "Focused on software development, systems analysis, database management, and business systems design. Built foundational knowledge in programming, system design, and IT project work.",
  },
  {
    title: "Higher Certificate in Information Technology: Support Services",
    school: "IIE Rosebank College",
    year: "2021",
    description:
      "Covered IT support, systems administration basics, networking fundamentals, and technical troubleshooting in business environments.",
  },
];

export function Education() {
  return (
    <Section id="education" eyebrow="Education" title="Academic foundation.">
      <div className="relative mx-auto max-w-3xl">
        <div className="absolute left-3 top-2 bottom-2 w-px bg-gradient-to-b from-primary/60 via-data/40 to-transparent md:left-4" />
        <ul className="space-y-10">
          {items.map((it) => (
            <li key={it.title} className="relative pl-10 md:pl-14">
              <span className="absolute left-0 top-1.5 grid h-6 w-6 place-items-center rounded-full bg-background ring-2 ring-primary md:left-1 md:h-7 md:w-7">
                <span className="h-2 w-2 rounded-full bg-primary" />
              </span>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-lg font-semibold text-foreground">🎓 {it.title}</h3>
                <span className="font-mono text-sm text-muted-foreground">{it.year}</span>
              </div>
              <p className="mt-1 text-primary">{it.school}</p>
              <p className="mt-3 leading-relaxed text-foreground/80">{it.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
