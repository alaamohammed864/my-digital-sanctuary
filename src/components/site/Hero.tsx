import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef, Suspense } from "react";
import * as THREE from "three";
import { motion } from "framer-motion";
import { FrameButton } from "./Navbar";

/** Cosmic spiral particle field — calm, elegant. */
function CosmicField() {
  const ref = useRef<THREE.Points>(null);

  const { positions, colors } = useMemo(() => {
    const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
    const count = isMobile ? 14000 : 38000;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const inner = new THREE.Color("#A78BFA");   // soft violet
    const outer = new THREE.Color("#7B2CBF");   // deep violet
    const branches = 4;
    const radius = 9;

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const r = Math.pow(Math.random(), 1.8) * radius;
      const branchAngle = ((i % branches) / branches) * Math.PI * 2;
      const spinAngle = r * 0.9;

      const rx = Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? 1 : -1) * 0.5 * r;
      const ry = Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? 1 : -1) * 0.35;
      const rz = Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? 1 : -1) * 0.5 * r;

      positions[i3]     = Math.cos(branchAngle + spinAngle) * r + rx;
      positions[i3 + 1] = ry;
      positions[i3 + 2] = Math.sin(branchAngle + spinAngle) * r + rz;

      const m = inner.clone().lerp(outer, r / radius);
      colors[i3]     = m.r;
      colors[i3 + 1] = m.g;
      colors[i3 + 2] = m.b;
    }
    return { positions, colors };
  }, []);

  const mouse = useRef({ x: 0, y: 0 });
  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.04;
    mouse.current.x += (state.pointer.x - mouse.current.x) * 0.04;
    mouse.current.y += (state.pointer.y - mouse.current.y) * 0.04;
    ref.current.rotation.x = mouse.current.y * 0.18;
    ref.current.rotation.z = mouse.current.x * 0.10;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.014}
        sizeAttenuation
        vertexColors
        transparent
        opacity={0.85}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: 0.2 + i * 0.12, duration: 0.9, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export function Hero() {
  return (
    <section id="top" className="relative min-h-screen w-full overflow-hidden">
      {/* 3D background */}
      <div className="absolute inset-0 -z-10">
        <Canvas camera={{ position: [0, 1.8, 7], fov: 60 }} dpr={[1, 1.5]}>
          <Suspense fallback={null}>
            <CosmicField />
          </Suspense>
        </Canvas>
      </div>

      {/* Vignette */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 25%, oklch(0.10 0.04 260 / 0.92) 95%)",
        }}
      />

      <div className="relative mx-auto flex min-h-screen max-w-[1100px] flex-col items-center justify-center px-6 text-center">
        <motion.div
          initial="hidden" animate="show" custom={0} variants={fadeUp}
          className="mb-10 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-4 py-1.5 text-[11px] font-medium tracking-[0.2em] text-primary"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-primary" style={{ animation: "pulse-status 1.6s ease-in-out infinite" }} />
          AVAILABLE FOR NEW OPPORTUNITIES
        </motion.div>

        <motion.h1
          initial="hidden" animate="show" custom={1} variants={fadeUp}
          className="font-display text-[clamp(2.6rem,9vw,7.5rem)] font-bold leading-[0.98] tracking-tight"
        >
          Alaa Mohammed<br />Saleh
        </motion.h1>

        <motion.p
          initial="hidden" animate="show" custom={2} variants={fadeUp}
          className="mt-8 text-[clamp(1.05rem,2.4vw,1.6rem)] font-light text-foreground/90"
        >
          Materials Engineer <span className="mx-2 text-primary">×</span> Creative Technologist
        </motion.p>

        <motion.p
          initial="hidden" animate="show" custom={3} variants={fadeUp}
          className="mt-3 text-sm text-muted-foreground"
        >
          مهندس مواد ومطور إبداعي · البصرة، العراق
        </motion.p>

        <motion.div
          initial="hidden" animate="show" custom={4} variants={fadeUp}
          className="mt-12 flex flex-wrap items-center justify-center gap-5"
        >
          <FrameButton href="#projects" primary>Explore Work</FrameButton>
          <FrameButton href="#contact">Contact Me</FrameButton>
        </motion.div>

        {/* Scroll mouse */}
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <div className="flex h-10 w-6 justify-center rounded-full border border-foreground/30 pt-2">
            <span className="h-2 w-1 animate-bounce rounded-full bg-foreground/60" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
