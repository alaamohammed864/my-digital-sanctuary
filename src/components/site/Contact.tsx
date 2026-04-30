import { motion } from "framer-motion";
import { Github, Linkedin, Instagram, Facebook, Youtube, Send, MessageCircle } from "lucide-react";

const socials = [
  { icon: Github,        label: "GitHub",    href: "https://github.com/alaamohammed864" },
  { icon: Linkedin,      label: "LinkedIn",  href: "https://www.linkedin.com/in/alaa-mohammed-saleh-72a52833a" },
  { icon: Send,          label: "Telegram",  href: "https://t.me/a19952alaa" },
  { icon: Instagram,     label: "Instagram", href: "https://www.instagram.com/alaamohammmadsalih/" },
  { icon: Facebook,      label: "Facebook",  href: "https://www.facebook.com/alaa199516" },
  { icon: Youtube,       label: "YouTube",   href: "https://www.youtube.com/@alaa-bc8dc" },
  { icon: MessageCircle, label: "X / Twitter", href: "https://x.com/ArtherAlfred" },
  { icon: MessageCircle, label: "TikTok",    href: "https://www.tiktok.com/@alaa.mohammed026" },
];

export function Contact() {
  return (
    <section id="contact" className="relative mx-auto max-w-5xl px-6 py-32">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="glass-strong relative overflow-hidden rounded-[2rem] p-10 md:p-16 text-center"
      >
        <div className="pointer-events-none absolute inset-0 grid-bg opacity-30" />
        <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full opacity-30 blur-3xl" style={{ background: "var(--gradient-plasma)" }} />
        <div className="pointer-events-none absolute -right-20 -bottom-20 h-72 w-72 rounded-full opacity-30 blur-3xl" style={{ background: "radial-gradient(var(--violet-glow), transparent)" }} />

        <div className="relative">
          <div className="mb-3 inline-block rounded-full glass px-3 py-1 text-xs tracking-widest text-accent">
            06 · CONNECT
          </div>
          <h2 className="font-display text-4xl font-bold md:text-6xl">
            هل لديك مشروع <span className="text-gradient">طموح؟</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-muted-foreground">
            هندسة، ذكاء اصطناعي، توأم رقمي، أو تطبيق ويب صناعي — لنبني شيئاً يستحق.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer"
                aria-label={s.label}
                className="glass group inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs transition-all hover:scale-105 hover:[box-shadow:var(--shadow-neon-cyan)]">
                <s.icon className="h-4 w-4 text-accent transition-transform group-hover:rotate-12" />
                <span>{s.label}</span>
              </a>
            ))}
          </div>

          <div className="mt-12 border-t border-border pt-6 text-xs text-muted-foreground">
            <p className="font-mono">alaamohammed864 · Basra · Iraq</p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
