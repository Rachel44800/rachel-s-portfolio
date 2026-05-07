import { ArrowUpRight, Code2, Database, Sparkles } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-hero-gradient" aria-hidden />
      <div className="absolute inset-0 grid-bg" aria-hidden />
      <div className="relative mx-auto max-w-6xl px-6 pt-24 pb-28 sm:pt-32 sm:pb-36">
        <div className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-surface/60 px-3 py-1 text-xs text-muted-foreground backdrop-blur">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-data opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-data" />
          </span>
          Available for new opportunities
        </div>

        <h1 className="mt-6 max-w-4xl font-display text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl">
          Rachel <span className="text-gradient">Madzunya</span>
        </h1>

        <p className="mt-5 max-w-2xl font-mono text-sm uppercase tracking-[0.18em] text-muted-foreground">
          Full Stack Developer{" "}
          <span className="mx-2 text-border">/</span>
          Data &amp; Systems Analyst
        </p>

        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-foreground/85 sm:text-xl">
          Building scalable web applications and transforming data into
          actionable business insights.
        </p>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground">
          I build real-world business systems — payment workflows, policy
          management platforms, e-commerce — using Python (Django), React, and
          SQL. I&apos;m currently expanding into data analytics and data
          engineering, focused on turning business data into decisions.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <a
            href="#projects"
            className="group inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-all hover:shadow-glow"
          >
            View my work
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-md border border-border bg-surface/60 px-5 py-3 text-sm font-medium text-foreground backdrop-blur transition-colors hover:bg-surface-elevated"
          >
            Contact me
          </a>
        </div>

        <div className="mt-16 grid gap-4 sm:grid-cols-3">
          <Stat icon={<Code2 className="h-4 w-4" />} label="Stack" value="Django · React · SQL" />
          <Stat icon={<Database className="h-4 w-4" />} label="Focus" value="Backend + Data" />
          <Stat icon={<Sparkles className="h-4 w-4" />} label="Currently" value="Production systems @ DK Africa" />
        </div>
      </div>
    </section>
  );
}

function Stat({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-lg border border-border/80 bg-surface/50 p-4 backdrop-blur">
      <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-muted-foreground">
        {icon} {label}
      </div>
      <div className="mt-2 text-sm font-medium text-foreground">{value}</div>
    </div>
  );
}
