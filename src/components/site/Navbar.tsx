import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const links = [
  { href: "#top",       label: "Home" },
  { href: "#about",     label: "About" },
  { href: "#twin",      label: "Dashboard" },
  { href: "#showcase",  label: "3D Showcase" },
  { href: "#projects",  label: "Projects" },
  { href: "#skills",    label: "Skills" },
  { href: "#contact",   label: "Contact" },
];

/** Twin-frame button: thin violet rectangles flanking a dark glass core. */
export function FrameButton({
  children, href, primary = false, onClick,
}: { children: React.ReactNode; href?: string; primary?: boolean; onClick?: () => void }) {
  const Tag = (href ? "a" : "button") as "a" | "button";
  return (
    <Tag
      href={href}
      onClick={onClick}
      className="group relative inline-flex items-center gap-3 outline-none"
    >
      <span aria-hidden className={`h-9 w-2 rounded-sm transition-all duration-500 ${primary ? "bg-primary/80 group-hover:bg-primary" : "bg-primary/40 group-hover:bg-primary/70"}`} />
      <span className="relative inline-flex items-center justify-center rounded-md border border-primary/30 bg-background/40 px-6 py-2 text-sm font-medium tracking-wide text-foreground backdrop-blur-md transition-all duration-300 group-hover:border-primary/60 group-hover:bg-background/60 group-hover:shadow-[0_0_24px_oklch(0.62_0.25_300_/_0.45)]">
        {children}
      </span>
      <span aria-hidden className={`h-9 w-2 rounded-sm transition-all duration-500 ${primary ? "bg-primary/80 group-hover:bg-primary" : "bg-primary/40 group-hover:bg-primary/70"}`} />
    </Tag>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-5 md:px-12">
        <a href="#top" className="font-display text-xl font-bold tracking-tight">
          ALAA<span className="text-primary">.</span>
        </a>

        <ul className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden lg:block">
          <FrameButton href="#contact" primary>Let's Talk</FrameButton>
        </div>

        <button
          onClick={() => setOpen((o) => !o)}
          className="rounded-md border border-border p-2 lg:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-6 mb-2 rounded-2xl glass-strong p-6 lg:hidden"
        >
          <ul className="flex flex-col gap-4">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block text-sm text-foreground"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </motion.div>
      )}
    </motion.nav>
  );
}
