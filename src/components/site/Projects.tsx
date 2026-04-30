import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import imgRefinery     from "@/assets/proj-refinery.jpg";
import imgSkillbridge  from "@/assets/proj-skillbridge.jpg";
import imgSafetyhub    from "@/assets/proj-safetyhub.jpg";
import imgVitalflow    from "@/assets/proj-vitalflow.jpg";
import imgSafesight    from "@/assets/proj-safesight.jpg";
import imgForge        from "@/assets/proj-forge.jpg";
import imgMaterial     from "@/assets/proj-material.jpg";
import imgLifting      from "@/assets/proj-lifting.jpg";
import imgAxiom        from "@/assets/proj-axiom.jpg";
import imgFlow         from "@/assets/proj-flowguardian.jpg";
import imgBrave        from "@/assets/proj-brave.jpg";
import imgOpti         from "@/assets/proj-opticanvas.jpg";

type P = {
  title: string;
  desc: string;
  tags: string[];
  href: string;
  img: string;
};

const projects: P[] = [
  { title: "Refinery Vision",    desc: "Digital twin for real-time refinery monitoring and telemetry.",    tags: ["React", "Three.js", "WebGL"],     href: "https://refinery-vision.vercel.app/",     img: imgRefinery },
  { title: "SkillBridge EdTech", desc: "Modern educational platform connecting students with courses.",     tags: ["React", "Vite", "Tailwind"],      href: "https://skillbridge-edtech-phi.vercel.app/", img: imgSkillbridge },
  { title: "Safety Hub Pro",     desc: "Industrial safety dashboard and hazard monitoring system.",         tags: ["Dashboard", "Recharts", "UI/UX"], href: "https://safety-hub-pro-9p4g.vercel.app/", img: imgSafetyhub },
  { title: "VitalFlow AI",       desc: "AI-driven fluid dynamics and pipe network optimization.",            tags: ["AI", "Visualization"],            href: "https://vitalflow-ai-ten.vercel.app/",    img: imgVitalflow },
  { title: "Safe Sight AI",      desc: "Computer vision application for site security and compliance.",     tags: ["Computer Vision", "Dashboard"],   href: "https://safe-sight-ai-delta.vercel.app/", img: imgSafesight },
  { title: "Forge AI · CAD",     desc: "Generative AI assisted mechanical design and CAD wireframing.",      tags: ["CAD", "AI Agent"],                href: "https://forge-ai-cad.vercel.app/",        img: imgForge },
  { title: "Material Forensics", desc: "Microscopic stress analysis and material property visualization.",   tags: ["Materials Science", "WebGL"],     href: "https://material-forensics.vercel.app/",  img: imgMaterial },
  { title: "Lifting Sigma",      desc: "Mechanical lifting and crane load capacity calculator.",             tags: ["Engineering", "Tools"],           href: "https://lifting-sigma.vercel.app/",       img: imgLifting },
  { title: "Axiom Monitor",      desc: "Advanced visual monitor for industrial telemetry.",                  tags: ["Telemetry", "Real-time"],         href: "https://axiom-visual-monitor.vercel.app/", img: imgAxiom },
  { title: "Flow Guardian IQ",   desc: "AI guardian for fluid pipelines — anomaly and leak detection.",     tags: ["Industrial AI"],                  href: "https://flow-guardian-iq-gbkz.vercel.app/", img: imgFlow },
  { title: "Brave Solver Studio",desc: "Software solutions studio for complex engineering problems.",        tags: ["Engineering", "Software"],        href: "https://brave-solver-studio.vercel.app/", img: imgBrave },
  { title: "OptiCanvas Hub",     desc: "Smart canvas with advanced interactive design primitives.",          tags: ["Design Tools"],                   href: "https://opticanvas-hub.vercel.app/#canvas", img: imgOpti },
];

export function Projects() {
  return (
    <section id="projects" className="relative mx-auto max-w-[1300px] px-6 py-32 md:px-12">
      <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="mb-4 text-[11px] font-medium tracking-[0.3em] text-primary">// 04 · WORK</p>
          <h2 className="font-display text-4xl font-bold md:text-6xl">
            Selected <span className="text-primary">Works</span>
          </h2>
        </div>
        <a href="https://github.com/alaamohammed864" target="_blank" rel="noreferrer"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground">
          View all on GitHub <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <motion.a
            key={p.title}
            href={p.href} target="_blank" rel="noreferrer"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="group relative flex flex-col overflow-hidden rounded-3xl border border-border bg-card/30 backdrop-blur-md transition-all duration-500 hover:border-primary/50 hover:shadow-[0_0_40px_oklch(0.62_0.25_300_/_0.25)]"
          >
            <div className="relative aspect-[16/10] overflow-hidden">
              <img
                src={p.img} alt={p.title} loading="lazy" width={1024} height={640}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent opacity-90" />
              <div className="absolute right-4 top-4 rounded-full border border-foreground/20 bg-background/60 p-2 opacity-0 backdrop-blur-md transition-all duration-500 group-hover:opacity-100 group-hover:translate-x-0 -translate-x-2">
                <ArrowUpRight className="h-4 w-4" />
              </div>
            </div>
            <div className="flex flex-1 flex-col p-6">
              <h3 className="font-display text-xl font-semibold transition-colors group-hover:text-primary">{p.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {p.tags.map((t) => (
                  <span key={t} className="rounded-full bg-secondary/60 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
