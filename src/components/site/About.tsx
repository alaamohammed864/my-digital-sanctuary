import { motion } from "framer-motion";
import avatar from "@/assets/avatar.jpg";

const timeline = [
  {
    year: "2024",
    title: "B.Sc. Materials Engineering",
    org: "University of Basra",
    items: [],
  },
  {
    year: "2023 — 2024",
    title: "Safety Supervisor / Project Assistant",
    org: "Basra Oil Fields",
    items: [
      "Bin Omar Field Development Project",
      "PS1 Depot — gas purification project",
      "Lahis Gas Separation Station — 3 pump units",
      "Pipeline connection project — 120 bar",
    ],
  },
];

export function About() {
  return (
    <section id="about" className="relative mx-auto max-w-[1200px] px-6 py-32 md:px-12">
      <div className="mb-16 text-center">
        <p className="mb-4 text-[11px] font-medium tracking-[0.3em] text-primary">// 01 · ABOUT</p>
        <h2 className="font-display text-4xl font-bold md:text-6xl">
          Engineer <span className="text-primary">×</span> Creator
        </h2>
      </div>

      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Avatar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <div className="relative mx-auto aspect-square w-full max-w-sm overflow-hidden rounded-[2rem] border border-primary/30">
            <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-tr from-primary/30 via-transparent to-accent/20 mix-blend-overlay" />
            <img
              src={avatar}
              alt="Alaa Mohammed Saleh"
              loading="lazy"
              width={768}
              height={768}
              className="h-full w-full object-cover"
            />
          </div>
          <p className="mt-5 text-center text-xs uppercase tracking-[0.3em] text-muted-foreground">
            Alaa Mohammed Saleh
          </p>
        </motion.div>

        {/* Bio + timeline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <p className="text-base leading-loose text-foreground/85 md:text-lg">
            I build at the rare intersection of heavy industry and modern web technology.
            By day, I apply <span className="text-primary">materials science</span> and
            structural analysis to oil &amp; gas infrastructure. By night, I craft
            immersive <span className="text-primary">digital twins</span>, 3D visualizations,
            and AI agents for the web.
          </p>

          <p className="mt-5 text-sm leading-loose text-muted-foreground" dir="rtl">
            أعمل في نقطة التقاطع النادرة بين الصناعات الثقيلة وتقنيات الويب الحديثة.
            في النهار، أطبق هندسة المواد والتحليل الإنشائي في البنية التحتية للنفط والغاز.
            وفي الليل، أصمم توائم رقمية تفاعلية، وتجارب بصرية ثلاثية الأبعاد، ووكلاء ذكاء اصطناعي.
          </p>

          <p className="mt-6 text-xs uppercase tracking-[0.25em] text-muted-foreground">
            Languages: <span className="text-foreground">Arabic (Native)</span> — English (Developing)
          </p>

          {/* Timeline */}
          <div className="mt-10">
            <h3 className="mb-6 font-display text-sm font-semibold tracking-[0.25em] text-primary">
              CAREER TIMELINE
            </h3>
            <ol className="relative space-y-8 border-l border-primary/20 pl-6">
              {timeline.map((t) => (
                <li key={t.title} className="relative">
                  <span className="absolute -left-[31px] top-1 h-3 w-3 rounded-full bg-primary shadow-[0_0_12px_var(--violet-glow)]" />
                  <p className="font-mono text-xs text-muted-foreground">{t.year}</p>
                  <h4 className="mt-1 font-display text-lg font-semibold">{t.title}</h4>
                  <p className="text-sm text-primary">{t.org}</p>
                  {t.items.length > 0 && (
                    <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
                      {t.items.map((it) => (
                        <li key={it} className="flex gap-2">
                          <span className="text-primary">▹</span>
                          <span>{it}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ol>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
