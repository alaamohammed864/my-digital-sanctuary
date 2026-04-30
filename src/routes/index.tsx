import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { DigitalTwin } from "@/components/site/DigitalTwin";
import { Showcase3D } from "@/components/site/Showcase3D";
import { Projects } from "@/components/site/Projects";
import { Skills } from "@/components/site/Skills";
import { Contact } from "@/components/site/Contact";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Alaa Mohammed Saleh · Materials Engineer × Creative Technologist" },
      {
        name: "description",
        content:
          "Portfolio of Alaa Mohammed Saleh — Materials Engineer from Basra, Iraq. Building digital twins, 3D web experiences, and AI agents at the intersection of heavy industry and modern web tech.",
      },
      { property: "og:title", content: "Alaa Mohammed Saleh · Engineer × Creator" },
      { property: "og:description", content: "Digital twins · 3D visualizations · AI agents · From oil & gas to the modern web." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

function Index() {
  return (
    <div className="relative">
      <Navbar />
      <main>
        <Hero />
        <About />
        <DigitalTwin />
        <Showcase3D />
        <Projects />
        <Skills />
        <Contact />
        <footer className="border-t border-border py-10 text-center font-mono text-xs text-muted-foreground">
          © {new Date().getFullYear()} Alaa Mohammed Saleh · Crafted with React, Three.js & ❤ in Basra
        </footer>
      </main>
    </div>
  );
}
