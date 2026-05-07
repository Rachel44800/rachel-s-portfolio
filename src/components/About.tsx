import { Section } from "./Section";

export function About() {
  return (
    <Section id="about" eyebrow="About" title="Engineer who ships, analyst in the making.">
      <div className="grid gap-8 md:grid-cols-5">
        <div className="md:col-span-3 space-y-5 text-base leading-relaxed text-foreground/85">
          <p>
            I&apos;m a Full Stack Developer at <span className="text-foreground font-medium">DK Africa Group</span>,
            where I design and ship production systems used to manage real
            customers, policies, and payments. My day-to-day spans Django on
            the backend, React on the frontend, and PostgreSQL in between.
          </p>
          <p>
            I&apos;ve built funeral policy management software, payment
            verification workflows, and internal tools that handle the full
            lifecycle of a policy — from onboarding through monthly billing.
            I work in an Agile environment with Jira, monitor production using
            Sentry and UptimeRobot, and care deeply about reliability.
          </p>
          <p>
            I&apos;m now expanding into <span className="text-data font-medium">data analytics and data
            engineering</span> — using Python (Pandas, NumPy), SQL, and
            visualization to turn business data into decisions. The same
            systems thinking that powers good backend design is what makes
            data work valuable.
          </p>
        </div>
        <aside className="md:col-span-2 rounded-xl border border-border bg-surface/60 p-6">
          <h3 className="font-display text-sm uppercase tracking-wider text-muted-foreground">
            At a glance
          </h3>
          <dl className="mt-4 space-y-4 text-sm">
            <Row k="Role" v="Full Stack Developer" />
            <Row k="Company" v="DK Africa Group" />
            <Row k="Core stack" v="Django · React · PostgreSQL" />
            <Row k="Data stack" v="Python · Pandas · SQL · Matplotlib" />
            <Row k="Methodology" v="Agile (Jira, ClickUp)" />
            <Row k="Open to" v="Full Stack, Software Eng, Data/Systems Analyst" />
          </dl>
        </aside>
      </div>
    </Section>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex justify-between gap-4 border-b border-border/60 pb-3 last:border-0 last:pb-0">
      <dt className="text-muted-foreground">{k}</dt>
      <dd className="text-right text-foreground">{v}</dd>
    </div>
  );
}
