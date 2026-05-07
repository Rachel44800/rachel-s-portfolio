import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader, SiteFooter } from "@/components/SiteChrome";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Experience } from "@/components/Experience";
import { Education } from "@/components/Education";
import { Projects } from "@/components/Projects";
import { SocialRail } from "@/components/SocialRail";
import { Skills } from "@/components/Skills";
import { Certificates } from "@/components/Certificates";

const title = "Rachel Madzunya — Full Stack Developer & Data/Systems Analyst";
const description =
  "Portfolio of Rachel Madzunya — Full Stack Developer at DK Africa Group building Django/React systems, payment workflows, and analytics projects in Python & SQL.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "author", content: "Rachel Madzunya" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <SocialRail />
      <main>
        <Hero />
        <About />
        <Experience />
        <Education />
        <Projects />
        <Skills />
        <Certificates />
      </main>
      <SiteFooter />
    </div>
  );
}
