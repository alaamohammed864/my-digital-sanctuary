import { type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface NeonButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "ghost";
  loading?: boolean;
  className?: string;
  ariaLabel?: string;
}

/**
 * Neon action button with rotating border beam.
 * GPU-accelerated (transform/opacity only). Full keyboard a11y.
 */
export function NeonButton({
  children, href, onClick, variant = "primary",
  loading = false, className, ariaLabel,
}: NeonButtonProps) {
  const Tag = (href ? "a" : "button") as "a" | "button";

  return (
    <Tag
      href={href}
      onClick={onClick}
      aria-label={ariaLabel}
      aria-busy={loading || undefined}
      className={cn(
        "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-7 py-3 text-sm font-medium tracking-wide",
        "transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform",
        "hover:scale-[1.05] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        variant === "primary"
          ? "neon-border bg-background text-foreground hover:[box-shadow:var(--shadow-neon-violet)]"
          : "glass text-foreground hover:[box-shadow:var(--shadow-neon-cyan)]",
        loading && "pointer-events-none opacity-70",
        className
      )}
    >
      {loading && (
        <span
          aria-hidden
          className="h-4 w-4 animate-spin rounded-full border-2 border-accent border-t-transparent"
        />
      )}
      <span className="relative z-10">{children}</span>
      {variant === "primary" && (
        <span
          aria-hidden
          className="absolute inset-0 -z-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{ background: "var(--gradient-plasma)", filter: "blur(18px)" }}
        />
      )}
    </Tag>
  );
}
