import { motion } from "framer-motion";

const items = [
  { title: "تطوير حقل بن عمر",         org: "Basra Oil Fields",        note: "مشاركة في الإشراف على عمليات التطوير الميدانية." },
  { title: "محطة اليمامة",              org: "Safety Supervision",      note: "إشراف سلامة على عمليات التشغيل والصيانة." },
  { title: "مستودع PS1",                org: "Gas Purification System", note: "مشاركة في مشروع منظومة تنقية الغاز." },
  { title: "محطة فصل غاز اللحيس",       org: "Pump Installation",        note: "الإشراف على تركيب 3 وحدات ضخ رئيسية." },
  { title: "خط الأنبوب 120 بار",        org: "Lahis ↔ Storage Tanks",    note: "مراقبة مشروع ربط الأنابيب بضغط 120 بار." },
];

export function Experience() {
  return (
    <section className="relative mx-auto max-w-5xl px-6 py-32">
      <div className="mb-12 text-center">
        <div className="mb-3 inline-block rounded-full glass px-3 py-1 text-xs tracking-widest text-accent">
          05 · FIELD
        </div>
        <h2 className="font-display text-4xl font-bold md:text-5xl">
          خبرة ميدانية في <span className="text-gradient">حقول البصرة</span>
        </h2>
      </div>

      <div className="relative space-y-6 before:absolute before:right-3 before:top-2 before:h-[calc(100%-1rem)] before:w-px before:bg-gradient-to-b before:from-accent before:via-primary before:to-transparent md:before:right-1/2">
        {items.map((it, i) => (
          <motion.div
            key={it.title}
            initial={{ opacity: 0, x: i % 2 ? 30 : -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: i * 0.05 }}
            className={`relative pr-10 md:w-1/2 ${i % 2 ? "md:mr-auto md:pl-10 md:pr-0 md:text-left" : "md:ml-auto md:pr-10 md:text-right"}`}
          >
            <span className="absolute right-1.5 top-2 h-3 w-3 rounded-full bg-accent shadow-[0_0_12px_var(--plasma)] md:right-auto md:left-auto" style={{ [i % 2 ? "left" : "right"]: "-1.4rem" } as React.CSSProperties} />
            <div className="glass rounded-2xl p-5">
              <h3 className="font-display text-lg font-semibold">{it.title}</h3>
              <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-accent">{it.org}</p>
              <p className="mt-2 text-sm text-muted-foreground">{it.note}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
