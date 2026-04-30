import { motion } from "framer-motion";
import { Wrench, Code2, Brain, ShieldAlert } from "lucide-react";

const groups = [
  {
    icon: Wrench,
    title: "Engineering Software",
    items: ["AutoCAD", "SolidWorks", "CATIA", "Revit", "ANSYS (Fluent, Granta)", "ETABS", "SAP2000", "Tekla", "Primavera P6", "Lumion", "V-Ray", "Plaxis", "MATLAB"],
  },
  {
    icon: Code2,
    title: "Web & Creative",
    items: ["React", "Vite", "Three.js", "WebGL", "Framer Motion", "GSAP", "TailwindCSS", "TypeScript"],
  },
  {
    icon: Brain,
    title: "AI & Automation",
    items: ["LLM Prompt Engineering", "AI Agents (RUTO)", "Telegram Bots (Python)", "NLP Tooling", "CNC G-code Conversion"],
  },
  {
    icon: ShieldAlert,
    title: "Industrial / HSE",
    items: ["Cold Work Permits", "Lift Planning", "Safety Supervision", "Digital Twins", "ALOHA Gas Modeling"],
  },
];

export function Skills() {
  return (
    <section id="skills" className="relative mx-auto max-w-[1200px] px-6 py-32 md:px-12">
      <div className="mb-14 text-center">
        <p className="mb-4 text-[11px] font-medium tracking-[0.3em] text-primary">// 05 · STACK</p>
        <h2 className="font-display text-4xl font-bold md:text-6xl">
          Technical <span className="text-primary">Arsenal</span>
        </h2>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {groups.map((g, idx) => (
          <motion.div
            key={g.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="glass-strong group relative overflow-hidden rounded-3xl p-7"
          >
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-primary/20 blur-3xl transition-opacity duration-500 group-hover:opacity-60" />
            <div className="relative">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl border border-primary/30 bg-primary/10">
                  <g.icon className="h-5 w-5 text-primary" />
                </span>
                <h3 className="font-display text-lg font-semibold">{g.title}</h3>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {g.items.map((it) => (
                  <span key={it}
                    className="rounded-full border border-border bg-secondary/40 px-3 py-1 text-xs text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground">
                    {it}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
