import { motion } from "framer-motion";
import { GraduationCap, MapPin, Languages, Briefcase } from "lucide-react";

const stats = [
  { icon: GraduationCap, label: "هندسة المواد", value: "جامعة البصرة · 2024" },
  { icon: MapPin, label: "الموقع", value: "البصرة، العراق" },
  { icon: Briefcase, label: "خبرة ميدانية", value: "حقول نفط البصرة" },
  { icon: Languages, label: "اللغات", value: "العربية · English" },
];

export function About() {
  return (
    <section id="about" className="relative mx-auto max-w-7xl px-6 py-32">
      <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mb-4 inline-block rounded-full glass px-3 py-1 text-xs tracking-widest text-accent">
            01 · ABOUT
          </div>
          <h2 className="font-display text-4xl font-bold md:text-5xl">
            من الفولاذ والنفط
            <br />
            إلى <span className="text-gradient">الكود والبكسل</span>
          </h2>
          <p className="mt-6 text-base leading-loose text-muted-foreground md:text-lg">
            مهندس مواد بشهادة جامعة البصرة (2024)، اشتغلت كمشرف سلامة ومساعد مشاريع في
            حقول نفط البصرة — من تطوير حقل بن عمر، إلى محطة اليمامة، ومحطة فصل غاز اللحيس
            (تركيب 3 وحدات ضخ، وربط أنابيب بضغط 120 بار).
          </p>
          <p className="mt-4 text-base leading-loose text-muted-foreground md:text-lg">
            بالتوازي، أبني واجهات ويب تفاعلية بـ React و Three.js، وأطوّر وكلاء ذكاء اصطناعي
            متخصصين، وأحوّل النماذج CAD إلى G-code لماكينات CNC، وأبرمج بوتات تيليغرام بـ Python.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-2 gap-4"
        >
          {stats.map((s) => (
            <div key={s.label} className="glass rounded-2xl p-6">
              <s.icon className="h-6 w-6 text-accent" />
              <div className="mt-4 text-xs uppercase tracking-wider text-muted-foreground">
                {s.label}
              </div>
              <div className="mt-1 text-base font-semibold text-foreground">{s.value}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
