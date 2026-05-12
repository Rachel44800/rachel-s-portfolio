"use client";

import { useState } from "react";
import { Github, Linkedin, Mail, Phone } from "lucide-react";
import { cn } from "@/lib/utils";

const items = [
  { href: "https://github.com/Rachel44800", label: "GitHub", Icon: Github },
  {
    href: "https://www.linkedin.com/in/rachel-madzunya-aa639725b",
    label: "LinkedIn",
    Icon: Linkedin,
  },
  { href: "mailto:rachelmadzunya@gmail.com", label: "Email", Icon: Mail },
  { href: "tel:+27712161743", label: "Phone", Icon: Phone },
];

const SPIN_MS = 560;

export function SocialRail() {
  const [spinningLabel, setSpinningLabel] = useState<string | null>(null);

  const triggerSpin = (label: string) => {
    setSpinningLabel(label);
    setTimeout(() => setSpinningLabel(null), SPIN_MS);
  };

  return (
    <aside className="fixed left-4 top-1/2 z-40 hidden -translate-y-1/2 md:block">
      <ul className="flex flex-col items-center gap-5">
        {items.map(({ href, label, Icon }) => (
          <li key={label}>
            <a
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noreferrer" : undefined}
              aria-label={label}
              onClick={() => triggerSpin(label)}
              className="group inline-flex h-10 w-10 items-center justify-center rounded-full text-muted-foreground transition-all duration-300 hover:scale-110 hover:text-primary hover:[filter:drop-shadow(0_0_8px_var(--primary))]"
            >
              <Icon
                className={cn(
                  "h-5 w-5 transition-transform",
                  spinningLabel === label && "animate-icon-spin-once",
                )}
              />
            </a>
          </li>
        ))}
      </ul>
    </aside>
  );
}
