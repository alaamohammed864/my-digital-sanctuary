import { motion } from "framer-motion";
import { Atom } from "lucide-react";

const links = [
  { href: "#about", label: "نبذة" },
  { href: "#skills", label: "المهارات" },
  { href: "#twin", label: "Digital Twin" },
  { href: "#projects", label: "المشاريع" },
  { href: "#contact", label: "تواصل" },
];

export function Navbar() {
  return (
    <motion.nav
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-4 z-50 mx-auto flex w-[min(92%,1100px)] items-center justify-between rounded-full glass px-5 py-2.5"
    >
      <a href="#top" className="flex items-center gap-2 font-display font-bold">
        <span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-accent to-primary text-background">
          <Atom className="h-4 w-4" />
        </span>
        <span className="text-sm tracking-wide">ALAA · M</span>
      </a>
      <ul className="hidden items-center gap-1 md:flex">
        {links.map((l) => (
          <li key={l.href}>
            <a
              href={l.href}
              className="rounded-full px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>
      <a
        href="#contact"
        className="rounded-full bg-gradient-to-r from-accent to-primary px-4 py-1.5 text-xs font-medium text-background transition-transform hover:scale-105"
      >
        احجز استشارة
      </a>
    </motion.nav>
  );
}
