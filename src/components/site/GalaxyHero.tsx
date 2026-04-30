import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef, Suspense } from "react";
import * as THREE from "three";
import { motion } from "framer-motion";
import { ArrowDown, Sparkles } from "lucide-react";
import { NeonButton } from "./NeonButton";

/**
 * Spiral Galaxy particle system.
 * BufferGeometry + additive shader for max performance.
 * Particle count adapts to device width.
 */
function Galaxy() {
  const ref = useRef<THREE.Points>(null);
  const mouse = useRef({ x: 0, y: 0 });

  const { positions, colors } = useMemo(() => {
    const count = typeof window !== "undefined" && window.innerWidth < 768 ? 18000 : 45000;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const colorInner = new THREE.Color("#22D3EE");
    const colorOuter = new THREE.Color("#7B2CBF");
    const branches = 5;
    const radius = 7;
    const spin = 1.2;
    const randomness = 0.45;

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const r = Math.pow(Math.random(), 1.6) * radius;
      const branchAngle = ((i % branches) / branches) * Math.PI * 2;
      const spinAngle = r * spin;

      const rx = Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? 1 : -1) * randomness * r;
      const ry = Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? 1 : -1) * randomness * 0.4;
      const rz = Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? 1 : -1) * randomness * r;

      positions[i3]     = Math.cos(branchAngle + spinAngle) * r + rx;
      positions[i3 + 1] = ry;
      positions[i3 + 2] = Math.sin(branchAngle + spinAngle) * r + rz;

      const mixed = colorInner.clone().lerp(colorOuter, r / radius);
      colors[i3]     = mixed.r;
      colors[i3 + 1] = mixed.g;
      colors[i3 + 2] = mixed.b;
    }
    return { positions, colors };
  }, []);

  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.05;
    // Mouse parallax
    const target = state.pointer;
    mouse.current.x += (target.x - mouse.current.x) * 0.04;
    mouse.current.y += (target.y - mouse.current.y) * 0.04;
    ref.current.rotation.x = mouse.current.y * 0.25;
    ref.current.rotation.z = mouse.current.x * 0.15;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.018}
        sizeAttenuation
        vertexColors
        transparent
        opacity={0.9}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: 0.15 + i * 0.12, duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export function GalaxyHero() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden">
      {/* 3D Canvas */}
      <div className="absolute inset-0 -z-10">
        <Canvas camera={{ position: [0, 2.2, 6.5], fov: 60 }} dpr={[1, 1.6]}>
          <Suspense fallback={null}>
            <Galaxy />
          </Suspense>
        </Canvas>
      </div>

      {/* Vignette overlay */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 30%, oklch(0.10 0.04 260 / 0.85) 90%)",
        }}
      />

      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col items-center justify-center px-6 text-center">
        <motion.div
          initial="hidden" animate="show"
          custom={0} variants={fadeUp}
          className="mb-6 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs tracking-wider text-muted-foreground"
        >
          <Sparkles className="h-3.5 w-3.5 text-accent" />
          <span>Materials Engineer · AI-Driven Web Architect · Basra, Iraq</span>
        </motion.div>

        <motion.h1
          initial="hidden" animate="show" custom={1} variants={fadeUp}
          className="font-display text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl lg:text-8xl"
        >
          <span className="block text-foreground">المهندس علاء محمد</span>
          <span className="mt-2 block text-gradient">Eng. Alaa Mohammed</span>
        </motion.h1>

        <motion.p
          initial="hidden" animate="show" custom={2} variants={fadeUp}
          className="mt-8 max-w-2xl text-base text-muted-foreground md:text-lg leading-relaxed"
        >
          أبني جسوراً بين الهندسة الصناعية الثقيلة والذكاء الاصطناعي — من حقول نفط البصرة
          إلى التوائم الرقمية ومحاكاة الفيزياء ثلاثية الأبعاد على الويب.
        </motion.p>

        <motion.div
          initial="hidden" animate="show" custom={3} variants={fadeUp}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <NeonButton href="#projects" variant="primary">استكشف المشاريع</NeonButton>
          <NeonButton href="#contact" variant="ghost">تواصل معي</NeonButton>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground"
        >
          <ArrowDown className="h-5 w-5 animate-bounce" />
        </motion.div>
      </div>
    </section>
  );
}
