"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";

const ROLE_TEXT = "Full Stack Developer/Data & Systems Analyst";
const TYPE_MS = 48;
const HOLD_AT_END_MS = 2800;
const ERASE_MS = 28;
const BETWEEN_LOOPS_MS = 600;

export function Hero() {
  const [display, setDisplay] = useState("");
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    let cancelled = false;
    let i = 0;
    let mode: "typing" | "holding" | "erasing" | "between" = "typing";

    const clear = () => {
      if (timeoutRef.current !== null) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
    };

    const schedule = (fn: () => void, ms: number) => {
      clear();
      timeoutRef.current = setTimeout(fn, ms);
    };

    const tick = () => {
      if (cancelled) return;

      if (mode === "typing") {
        if (i < ROLE_TEXT.length) {
          i += 1;
          setDisplay(ROLE_TEXT.slice(0, i));
          schedule(tick, TYPE_MS);
        } else {
          mode = "holding";
          schedule(() => {
            if (cancelled) return;
            mode = "erasing";
            tick();
          }, HOLD_AT_END_MS);
        }
        return;
      }

      if (mode === "erasing") {
        if (i > 0) {
          i -= 1;
          setDisplay(ROLE_TEXT.slice(0, i));
          schedule(tick, ERASE_MS);
        } else {
          mode = "between";
          schedule(() => {
            if (cancelled) return;
            mode = "typing";
            tick();
          }, BETWEEN_LOOPS_MS);
        }
      }
    };

    schedule(tick, 400);

    return () => {
      cancelled = true;
      clear();
    };
  }, []);

  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-hero-gradient" aria-hidden />
      <div className="absolute inset-0 grid-bg" aria-hidden />
      <div className="relative mx-auto flex min-h-[80vh] max-w-4xl flex-col items-center justify-center px-6 py-24 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-surface/60 px-3 py-1 text-xs text-muted-foreground backdrop-blur">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-data opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-data" />
          </span>
          Available for new opportunities
        </div>

        <h1 className="mt-6 font-display text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl">
          Rachel <span className="text-gradient">Madzunya</span>
        </h1>

        <p
          className="mx-auto mt-5 min-h-[3rem] max-w-xl font-mono text-sm uppercase tracking-[0.18em] text-muted-foreground sm:min-h-[1.75rem]"
          aria-live="polite"
        >
          <span>{display}</span>
          <span className="ml-0.5 inline-block w-[0.55ch] animate-pulse font-normal text-primary">
            ▍
          </span>
        </p>

        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-foreground/85 sm:text-xl">
          Building scalable web applications and transforming data into actionable business
          insights.
        </p>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground">
          I build real-world business systems — payment workflows, policy management platforms,
          e-commerce — using Python (Django), React, and SQL. I&apos;m currently expanding into data
          analytics and data engineering, focused on turning business data into decisions.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#projects"
            className="group inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-all hover:shadow-glow"
          >
            View my work
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
