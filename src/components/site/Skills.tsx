import { motion } from "framer-motion";
import { Code2, Cpu, Brain, HardHat, Box, Bot } from "lucide-react";

const groups = [
  {
    icon: Code2,
    title: "تطوير الويب",
    color: "from-accent to-primary",
    items: ["React", "Vite", "TypeScript", "Three.js", "WebGL", "Tailwind", "HTML/CSS/JS"],
  },
  {
    icon: Box,
    title: "التصميم والمحاكاة 3D",
    color: "from-primary to-accent",
    items: ["AutoCAD", "SolidWorks", "CATIA", "Fusion 360", "Inventor", "Blender", "SketchUp", "Rhino", "3ds Max", "Lumion", "Twinmotion"],
  },
  {
    icon: HardHat,
    title: "الهندسة الإنشائية",
    color: "from-accent to-emerald-pulse",
    items: ["ETABS", "SAP2000", "STAAD.Pro", "Tekla", "SAFE", "Robot Structural", "ProtaStructure", "CYPECAD"],
  },
  {
    icon: Cpu,
    title: "التحليل الهندسي",
    color: "from-primary to-violet-glow",
    items: ["ANSYS Fluent", "Granta Selector", "Abaqus", "COMSOL", "MATLAB", "Simulink", "LS-DYNA", "ALOHA"],
  },
  {
    icon: Brain,
    title: "الذكاء الاصطناعي",
    color: "from-violet-glow to-accent",
    items: ["LLM Engineering", "Prompt Architecture", "AI Agents (RUTO)", "NLP Tools", "Workflow Automation"],
  },
  {
    icon: Bot,
    title: "الأتمتة والبرمجة",
    color: "from-accent to-amber-warn",
    items: ["Python Bots", "C++ Data Structures", "VBA Excel", "G-code / CNC", "SCADA", "EPLAN"],
  },
];

export function Skills() {
  return (
    <section id="skills" className="relative mx-auto max-w-7xl px-6 py-32">
      <div className="mb-14 text-center">
        <div className="mb-3 inline-block rounded-full glass px-3 py-1 text-xs tracking-widest text-accent">
          02 · STACK
        </div>
        <h2 className="font-display text-4xl font-bold md:text-5xl">
          ترسانة <span className="text-gradient">تقنية متعددة الأبعاد</span>
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
          أكثر من 50 أداة متخصصة عبر التصميم، التحليل، الإنشاء، الأتمتة، والذكاء الاصطناعي.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {groups.map((g, idx) => (
          <motion.div
            key={g.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
            className="glass group relative overflow-hidden rounded-3xl p-6"
          >
            <div
              className={`absolute -right-12 -top-12 h-40 w-40 rounded-full bg-gradient-to-br ${g.color} opacity-20 blur-3xl transition-opacity duration-500 group-hover:opacity-40`}
            />
            <g.icon className="h-7 w-7 text-accent" />
            <h3 className="mt-4 font-display text-xl font-semibold">{g.title}</h3>
            <div className="mt-5 flex flex-wrap gap-2">
              {g.items.map((it) => (
                <span
                  key={it}
                  className="rounded-full border border-border bg-secondary/40 px-3 py-1 text-xs text-muted-foreground transition-colors hover:border-accent hover:text-foreground"
                >
                  {it}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
