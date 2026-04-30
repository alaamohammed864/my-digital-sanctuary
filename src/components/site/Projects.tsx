import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

type Project = {
  title: string;
  desc: string;
  tag: string;
  live?: string;
  repo?: string;
  accent: string;
};

const projects: Project[] = [
  { title: "Refinery Vision",        desc: "نظام مراقبة بصري ذكي للمصافي بتحليل لحظي للمؤشرات.",      tag: "Digital Twin",     live: "https://refinery-vision.vercel.app/",     repo: "https://github.com/alaamohammed864/refinery-vision",     accent: "from-accent to-primary" },
  { title: "Forge AI · CAD",         desc: "تصميم هندسي مدعوم بالذكاء الاصطناعي وتوليد G-code.",      tag: "AI / CAD",         live: "https://forge-ai-cad.vercel.app/",        repo: "https://github.com/alaamohammed864/forge-ai-cad",        accent: "from-primary to-violet-glow" },
  { title: "Material Forensics",     desc: "تحليل وفحص المواد بمنهجية جنائية هندسية.",                 tag: "Materials",        live: "https://material-forensics.vercel.app/",  repo: "https://github.com/alaamohammed864/material-forensics", accent: "from-violet-glow to-accent" },
  { title: "Lift Safe Pro",          desc: "إدارة خطط الرفع للمعدات الثقيلة والكرينات بأمان.",         tag: "HSE / Lifting",    live: "https://lifting-sigma.vercel.app/",       repo: "https://github.com/alaamohammed864/lift-safe-pro",       accent: "from-accent to-emerald-pulse" },
  { title: "Safe Sight AI",          desc: "أمان وسلامة صناعية بالرؤية الحاسوبية.",                    tag: "Computer Vision",  live: "https://safe-sight-ai-delta.vercel.app/", repo: "https://github.com/alaamohammed864/safe-sight-ai",      accent: "from-amber-warn to-accent" },
  { title: "VitalFlow AI",           desc: "نظام ذكاء اصطناعي حيوي لتحليل التدفقات الحرجة.",           tag: "Healthcare AI",    live: "https://vitalflow-ai-ten.vercel.app/",    repo: "https://github.com/alaamohammed864/vitalflow-ai",       accent: "from-primary to-accent" },
  { title: "SkillBridge EdTech",     desc: "منصة تعليم تكنولوجية تربط المهارات بالسوق.",                tag: "EdTech",           live: "https://skillbridge-edtech-phi.vercel.app/", repo: "https://github.com/alaamohammed864/skillbridge-edtech", accent: "from-accent to-primary" },
  { title: "Brave Solver Studio",    desc: "استوديو حلول برمجية لمشكلات هندسية معقدة.",                 tag: "Engineering",      live: "https://brave-solver-studio.vercel.app/", repo: "https://github.com/alaamohammed864/brave-solver-studio", accent: "from-violet-glow to-primary" },
  { title: "Axiom Visual Monitor",   desc: "مراقبة بصرية ذكية للأنظمة الصناعية الحرجة.",                tag: "Monitoring",       live: "https://axiom-visual-monitor.vercel.app/", repo: "https://github.com/alaamohammed864/axiom-visual-monitor", accent: "from-accent to-violet-glow" },
  { title: "Flow Guardian IQ",       desc: "حارس تدفقات السوائل بالذكاء الاصطناعي.",                    tag: "Industrial AI",    live: "https://flow-guardian-iq-gbkz.vercel.app/", accent: "from-emerald-pulse to-accent" },
  { title: "Safety Hub Pro",         desc: "محور سلامة احترافي للمنشآت الصناعية.",                      tag: "HSE",              live: "https://safety-hub-pro-9p4g.vercel.app/", accent: "from-amber-warn to-crimson-alert" },
  { title: "OptiCanvas Hub",         desc: "لوحة تصميم ذكية مع عناصر تفاعلية متقدمة.",                  tag: "Design Tools",     live: "https://opticanvas-hub.vercel.app/#canvas", accent: "from-primary to-accent" },
];

export function Projects() {
  return (
    <section id="projects" className="relative mx-auto max-w-7xl px-6 py-32">
      <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
        <div>
          <div className="mb-3 inline-block rounded-full glass px-3 py-1 text-xs tracking-widest text-accent">
            04 · WORK
          </div>
          <h2 className="font-display text-4xl font-bold md:text-5xl">
            مختارات من <span className="text-gradient">المختبر</span>
          </h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            أكثر من 30 مشروعاً منشوراً تجمع بين التطبيق الصناعي والذكاء الاصطناعي وتجربة المستخدم.
          </p>
        </div>
        <a
          href="https://github.com/alaamohammed864"
          target="_blank" rel="noreferrer"
          className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs transition-transform hover:scale-105"
        >
          <Github className="h-4 w-4" /> كل المستودعات على GitHub
        </a>
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <motion.article
            key={p.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="glass group relative flex flex-col overflow-hidden rounded-3xl p-6"
          >
            <div className={`absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br ${p.accent} opacity-25 blur-3xl transition-all duration-700 group-hover:opacity-60 group-hover:scale-150`} />
            <span className="self-start rounded-full bg-secondary/60 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-accent">
              {p.tag}
            </span>
            <h3 className="mt-4 font-display text-xl font-semibold">{p.title}</h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
            <div className="mt-5 flex items-center gap-3">
              {p.live && (
                <a href={p.live} target="_blank" rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-accent hover:underline">
                  <ExternalLink className="h-3.5 w-3.5" /> Live
                </a>
              )}
              {p.repo && (
                <a href={p.repo} target="_blank" rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground">
                  <Github className="h-3.5 w-3.5" /> Code
                </a>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
