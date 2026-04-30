import { motion } from "framer-motion";
import { Github, Linkedin, Youtube, Send, Instagram, Mail, Twitter, Box } from "lucide-react";

const socials = [
  { icon: Linkedin,  label: "LinkedIn",   href: "https://www.linkedin.com/in/alaa-mohammed-saleh-72a52833a" },
  { icon: Github,    label: "GitHub",     href: "https://github.com/alaamohammed864" },
  { icon: Youtube,   label: "YouTube",    href: "https://www.youtube.com/@alaa-bc8dc" },
  { icon: Twitter,   label: "X / Twitter",href: "https://x.com/ArtherAlfred" },
  { icon: Instagram, label: "Instagram",  href: "https://www.instagram.com/alaamohammmadsalih/" },
  { icon: Send,      label: "Telegram",   href: "https://t.me/a19952alaa" },
  { icon: Box,       label: "GrabCAD",    href: "https://grabcad.com/alaa.mohaamed-1" },
];

export function Contact() {
  return (
    <section id="contact" className="relative mx-auto max-w-[1100px] px-6 py-32 md:px-12">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="text-center"
      >
        <p className="mb-4 text-[11px] font-medium tracking-[0.3em] text-primary">// 06 · CONNECT</p>
        <h2 className="font-display text-4xl font-bold md:text-6xl">
          Let's Build <span className="text-primary">Together</span>
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-muted-foreground">
          Whether it's an oil refinery digital twin or a heavy industry application,
          I'm always open to discussing new projects and creative ideas.
        </p>

        <a
          href="mailto:alaamohammed864@gmail.com"
          className="group mt-12 inline-flex items-center gap-3 rounded-2xl border border-primary/40 bg-background/40 px-7 py-4 backdrop-blur-md transition-all hover:border-primary hover:shadow-[0_0_40px_oklch(0.62_0.25_300_/_0.45)]"
        >
          <Mail className="h-5 w-5 text-primary" />
          <span className="font-mono text-sm">alaamohammed864</span>
          <span className="text-muted-foreground">@gmail.com</span>
        </a>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
          {socials.map((s) => (
            <a
              key={s.label} href={s.href} target="_blank" rel="noreferrer"
              aria-label={s.label}
              className="group inline-flex items-center gap-2 rounded-full border border-border bg-card/30 px-4 py-2 text-xs backdrop-blur-md transition-all hover:border-primary/60 hover:text-primary"
            >
              <s.icon className="h-3.5 w-3.5" />
              <span>{s.label}</span>
            </a>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
