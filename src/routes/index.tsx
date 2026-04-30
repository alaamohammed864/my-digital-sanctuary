import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { GalaxyHero } from "@/components/site/GalaxyHero";
import { About } from "@/components/site/About";
import { Skills } from "@/components/site/Skills";
import { DigitalTwin } from "@/components/site/DigitalTwin";
import { Projects } from "@/components/site/Projects";
import { Experience } from "@/components/site/Experience";
import { Contact } from "@/components/site/Contact";
import { SectionDivider } from "@/components/site/SectionDivider";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "علاء محمد · مهندس مواد ومطور ويب AI · البصرة" },
      {
        name: "description",
        content:
          "موقع المهندس علاء محمد — مهندس مواد من جامعة البصرة، مطور واجهات ويب تفاعلية ثلاثية الأبعاد، ومتخصص في الذكاء الاصطناعي والتوائم الرقمية.",
      },
      { property: "og:title", content: "Eng. Alaa Mohammed · Materials & AI Web Architect" },
      { property: "og:description", content: "Cinematic portfolio — 3D, AI agents, Digital Twins, industrial automation." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

function Index() {
  return (
    <div id="top" dir="rtl" lang="ar" className="relative">
      <Navbar />
      <main>
        <GalaxyHero />
        <SectionDivider label="// PROFILE" />
        <About />
        <SectionDivider label="// CAPABILITIES" />
        <Skills />
        <SectionDivider label="// LIVE TELEMETRY" />
        <DigitalTwin />
        <SectionDivider label="// PORTFOLIO" />
        <Projects />
        <SectionDivider label="// FIELD WORK" />
        <Experience />
        <SectionDivider label="// LET'S TALK" />
        <Contact />
        <footer className="border-t border-border py-10 text-center font-mono text-xs text-muted-foreground">
          © {new Date().getFullYear()} Alaa Mohammed · Crafted with React, Three.js & ❤ in Basra
        </footer>
      </main>
    </div>
  );
}
