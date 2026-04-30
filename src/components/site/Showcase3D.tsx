import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Float } from "@react-three/drei";
import { Suspense, useRef, useState } from "react";
import * as THREE from "three";
import { motion } from "framer-motion";

/** Distillation tower built from primitives — no GLTF needed. */
function DistillationTower({ onHotspotClick }: { onHotspotClick: (id: number) => void }) {
  const group = useRef<THREE.Group>(null);
  useFrame((_, d) => { if (group.current) group.current.rotation.y += d * 0.15; });

  return (
    <group ref={group} position={[0, -1.5, 0]}>
      {/* Base */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[1.2, 1.2, 0.3, 32]} />
        <meshStandardMaterial color="#1a2547" metalness={0.8} roughness={0.3} />
      </mesh>
      {/* Main column */}
      <mesh position={[0, 1.6, 0]}>
        <cylinderGeometry args={[0.7, 0.9, 3, 32]} />
        <meshStandardMaterial color="#2a3568" metalness={0.7} roughness={0.25} emissive="#7B2CBF" emissiveIntensity={0.15} />
      </mesh>
      {/* Top cap */}
      <mesh position={[0, 3.3, 0]}>
        <cylinderGeometry args={[0.6, 0.7, 0.4, 32]} />
        <meshStandardMaterial color="#1a2547" metalness={0.8} roughness={0.3} />
      </mesh>
      {/* Top spire */}
      <mesh position={[0, 3.8, 0]}>
        <coneGeometry args={[0.5, 0.6, 32]} />
        <meshStandardMaterial color="#7B2CBF" emissive="#7B2CBF" emissiveIntensity={0.6} />
      </mesh>

      {/* Rings */}
      {[0.5, 1.2, 2, 2.7].map((y, i) => (
        <mesh key={i} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.85 - i * 0.04, 0.04, 12, 32]} />
          <meshStandardMaterial color="#22D3EE" emissive="#22D3EE" emissiveIntensity={0.4} />
        </mesh>
      ))}

      {/* Side pipes */}
      {[0.7, 1.8, 2.9].map((y, i) => (
        <mesh key={`p${i}`} position={[1.1, y, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.08, 0.08, 0.7, 16]} />
          <meshStandardMaterial color="#2a3568" metalness={0.6} roughness={0.3} />
        </mesh>
      ))}

      {/* Hotspots */}
      {[
        { id: 1, pos: [0.95, 2.7, 0] as [number, number, number] },
        { id: 2, pos: [0.95, 1.6, 0] as [number, number, number] },
        { id: 3, pos: [0.95, 0.6, 0] as [number, number, number] },
      ].map((h) => (
        <Hotspot key={h.id} position={h.pos} onClick={() => onHotspotClick(h.id)} />
      ))}
    </group>
  );
}

function Hotspot({ position, onClick }: { position: [number, number, number]; onClick: () => void }) {
  const ref = useRef<THREE.Mesh>(null);
  const [hover, setHover] = useState(false);
  useFrame((state) => {
    if (!ref.current) return;
    const s = 1 + Math.sin(state.clock.elapsedTime * 3) * 0.15;
    ref.current.scale.setScalar(hover ? s * 1.4 : s);
  });
  return (
    <mesh
      ref={ref}
      position={position}
      onClick={(e) => { e.stopPropagation(); onClick(); }}
      onPointerOver={(e) => { e.stopPropagation(); setHover(true); document.body.style.cursor = "pointer"; }}
      onPointerOut={() => { setHover(false); document.body.style.cursor = "auto"; }}
    >
      <sphereGeometry args={[0.09, 16, 16]} />
      <meshStandardMaterial color="#22D3EE" emissive="#22D3EE" emissiveIntensity={2} toneMapped={false} />
    </mesh>
  );
}

const HOTSPOT_DATA: Record<number, { label: string; value: string; sub: string }> = {
  1: { label: "TOP TRAY",    value: "112.4 °C", sub: "Light hydrocarbon vapor" },
  2: { label: "MID SECTION", value: "248.7 °C", sub: "Kerosene draw" },
  3: { label: "BOTTOM",      value: "367.2 °C", sub: "Heavy residue outlet" },
};

export function Showcase3D() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="showcase" className="relative mx-auto max-w-[1200px] px-6 py-32 md:px-12">
      <div className="mb-14 text-center">
        <p className="mb-4 text-[11px] font-medium tracking-[0.3em] text-primary">// 03 · 3D</p>
        <h2 className="font-display text-4xl font-bold md:text-6xl">
          Interactive <span className="text-primary">3D Models</span>
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
          Explore a distillation column model with interactive telemetry hotspots. Click the glowing nodes to reveal simulated data.
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8 }}
        className="relative grid gap-6 lg:grid-cols-12"
      >
        {/* Canvas */}
        <div className="glass-strong relative h-[500px] overflow-hidden rounded-3xl lg:col-span-8">
          <div className="absolute left-5 top-5 z-10 flex items-center gap-2 rounded-full border border-primary/30 bg-background/40 px-3 py-1 text-[10px] font-mono uppercase tracking-widest text-primary backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" style={{ animation: "pulse-status 1.6s ease-in-out infinite" }} />
            3D Preview
          </div>
          <Canvas camera={{ position: [4, 2, 5], fov: 50 }} dpr={[1, 1.5]}>
            <Suspense fallback={null}>
              <ambientLight intensity={0.4} />
              <pointLight position={[5, 5, 5]} intensity={1.5} color="#7B2CBF" />
              <pointLight position={[-5, 3, -5]} intensity={1} color="#22D3EE" />
              <Float speed={1} rotationIntensity={0.2} floatIntensity={0.3}>
                <DistillationTower onHotspotClick={setActive} />
              </Float>
              <OrbitControls
                enablePan={false}
                minDistance={4} maxDistance={10}
                minPolarAngle={Math.PI / 4} maxPolarAngle={Math.PI / 2}
                autoRotate autoRotateSpeed={0.6}
              />
            </Suspense>
          </Canvas>

          {/* Tooltip */}
          {active !== null && (
            <motion.div
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              className="absolute bottom-5 left-1/2 -translate-x-1/2 rounded-2xl border border-accent/40 bg-background/70 px-5 py-3 text-center backdrop-blur-xl"
            >
              <p className="font-mono text-[10px] uppercase tracking-widest text-accent">{HOTSPOT_DATA[active].label}</p>
              <p className="mt-1 font-mono text-2xl font-bold">{HOTSPOT_DATA[active].value}</p>
              <p className="text-xs text-muted-foreground">{HOTSPOT_DATA[active].sub}</p>
            </motion.div>
          )}
        </div>

        {/* Info panel */}
        <div className="space-y-5 lg:col-span-4">
          <div className="glass-strong rounded-2xl p-6">
            <h3 className="font-display text-xl font-semibold">Distillation Tower</h3>
            <p className="mt-1 font-mono text-xs uppercase tracking-widest text-primary">CDU-04</p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Interactive 3D model loads in your browser. Drag to rotate, scroll to zoom,
              click any cyan hotspot for live telemetry.
            </p>
          </div>
          <div className="glass-strong rounded-2xl p-6">
            <h4 className="font-display text-xs font-semibold tracking-widest text-muted-foreground">SPECS</h4>
            <dl className="mt-3 space-y-2 text-sm">
              {[
                ["Height",       "32.4 m"],
                ["Trays",        "42"],
                ["Capacity",     "85,000 bbl/day"],
                ["Status",       "Operational"],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between border-b border-border/50 pb-1.5">
                  <dt className="text-muted-foreground">{k}</dt>
                  <dd className="font-mono text-foreground">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
