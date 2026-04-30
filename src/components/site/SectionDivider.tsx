import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

/**
 * Cinematic scroll divider — converging lines + parallax glow.
 * Lightweight, GPU-accelerated (transform/opacity only).
 */
export function SectionDivider({ label }: { label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x1 = useTransform(scrollYProgress, [0, 1], ["-30%", "30%"]);
  const x2 = useTransform(scrollYProgress, [0, 1], ["30%", "-30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.2, 1, 0.2]);

  return (
    <div ref={ref} className="relative mx-auto flex max-w-7xl items-center gap-4 px-6 py-12">
      <motion.div style={{ x: x1, opacity }} className="h-px flex-1 bg-gradient-to-r from-transparent via-accent to-transparent" />
      <motion.span style={{ opacity }} className="font-mono text-[10px] uppercase tracking-[0.4em] text-muted-foreground">
        {label}
      </motion.span>
      <motion.div style={{ x: x2, opacity }} className="h-px flex-1 bg-gradient-to-r from-transparent via-primary to-transparent" />
    </div>
  );
}
