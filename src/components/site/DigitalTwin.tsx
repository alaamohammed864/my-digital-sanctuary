import { useEffect, useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Activity, Gauge, Thermometer, Droplets, AlertTriangle, CheckCircle2 } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip, AreaChart, Area, CartesianGrid } from "recharts";

/**
 * CDU-04 Digital Twin Dashboard.
 * SSR-safe: initial state is deterministic (no Math.random in initializer).
 * Live data starts after mount via setInterval.
 */
type Tick = { t: string; pressure: number; temp: number; flow: number };

const SEED: Tick[] = Array.from({ length: 30 }, (_, i) => {
  // Deterministic sine-based seed so server & client match on hydrate
  const s1 = Math.sin(i * 0.7);
  const s2 = Math.sin(i * 0.55 + 1);
  const s3 = Math.sin(i * 0.4 + 2);
  return {
    t: `${i}s`,
    pressure: 110 + s1 * 6,
    temp: 348 + s2 * 12,
    flow: 845 + s3 * 28,
  };
});

function useLiveTicks(maxPoints = 30) {
  const [data, setData] = useState<Tick[]>(SEED);
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
    const id = setInterval(() => {
      setData((prev) => {
        const last = prev[prev.length - 1];
        const next: Tick = {
          t: `${parseInt(last.t) + 1}s`,
          pressure: Math.max(95, Math.min(125, last.pressure + (Math.random() - 0.5) * 4)),
          temp:     Math.max(320, Math.min(370, last.temp + (Math.random() - 0.5) * 6)),
          flow:     Math.max(780, Math.min(880, last.flow + (Math.random() - 0.5) * 12)),
        };
        return [...prev.slice(1), next];
      });
    }, 1500);
    return () => clearInterval(id);
  }, [maxPoints]);
  return { data, mounted };
}

function StatusDot({ status }: { status: "ok" | "warn" | "alert" }) {
  const color =
    status === "ok" ? "bg-emerald-pulse" : status === "warn" ? "bg-amber-warn" : "bg-crimson-alert";
  return (
    <span className="relative flex h-2.5 w-2.5">
      <span className={`absolute inline-flex h-full w-full rounded-full ${color} opacity-75`} style={{ animation: "pulse-status 1.6s ease-in-out infinite" }} />
      <span className={`relative inline-flex h-2.5 w-2.5 rounded-full ${color}`} />
    </span>
  );
}

function MetricCard({
  icon: Icon, label, value, unit, status, accent, mounted,
}: {
  icon: typeof Gauge; label: string; value: number; unit: string;
  status: "ok" | "warn" | "alert"; accent: string; mounted: boolean;
}) {
  return (
    <div className="glass-strong relative overflow-hidden rounded-2xl p-5">
      <div className="absolute right-0 top-0 h-24 w-24 rounded-full opacity-30 blur-2xl" style={{ background: accent }} />
      <div className="flex items-start justify-between">
        <Icon className="h-5 w-5 text-primary" />
        <StatusDot status={status} />
      </div>
      {/* suppressHydrationWarning because numbers update post-mount */}
      <div className="mt-4 font-mono text-3xl font-bold tabular-nums" suppressHydrationWarning>
        {mounted ? value.toFixed(1) : value.toFixed(1)}
        <span className="ml-1 text-sm font-normal text-muted-foreground">{unit}</span>
      </div>
      <div className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">{label}</div>
    </div>
  );
}

export function DigitalTwin() {
  const { data, mounted } = useLiveTicks();
  const latest = data[data.length - 1];

  const alerts = useMemo(() => [
    { type: "ok" as const,    text: "PS1 — Gas separation module within limits",     time: "2m ago" },
    { type: "warn" as const,  text: "Lahis Pump #02 — slight vibration increase",    time: "5m ago" },
    { type: "ok" as const,    text: "120-bar pipeline — pressure stable",             time: "8m ago" },
  ], []);

  return (
    <section id="twin" className="relative mx-auto max-w-[1200px] px-6 py-32 md:px-12">
      <div className="mb-14 text-center">
        <p className="mb-4 text-[11px] font-medium tracking-[0.3em] text-primary">// 02 · LIVE</p>
        <h2 className="font-display text-4xl font-bold md:text-6xl">
          Digital Twin <span className="text-primary">Dashboard</span>
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
          Real-time monitoring interface for industrial infrastructure — built with modern web tech.
        </p>
      </div>

      <div className="grid gap-5 lg:grid-cols-12">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-12">
          <MetricCard mounted={mounted} icon={Gauge}       label="System Pressure"  value={latest.pressure} unit="bar"   status={latest.pressure > 120 ? "warn" : "ok"} accent="oklch(0.62 0.25 300 / 0.6)" />
          <MetricCard mounted={mounted} icon={Thermometer} label="Core Temperature" value={latest.temp}     unit="°C"    status={latest.temp > 365 ? "warn" : "ok"}     accent="oklch(0.65 0.25 25 / 0.5)" />
          <MetricCard mounted={mounted} icon={Droplets}    label="Flow Rate"        value={latest.flow}     unit="m³/h"  status="ok"                                     accent="oklch(0.78 0.18 200 / 0.5)" />
        </div>

        <div className="glass-strong rounded-2xl p-6 lg:col-span-8">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="flex items-center gap-2 font-display text-sm font-semibold tracking-wider">
              <Activity className="h-4 w-4 text-primary" /> PRESSURE & TEMPERATURE
            </h3>
            <div className="flex gap-3 text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-primary" /> Pressure</span>
              <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-accent" /> Temp</span>
            </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="pGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="oklch(0.62 0.25 300)" stopOpacity={0.45} />
                    <stop offset="95%" stopColor="oklch(0.62 0.25 300)" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="tGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="oklch(0.78 0.18 200)" stopOpacity={0.45} />
                    <stop offset="95%" stopColor="oklch(0.78 0.18 200)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="oklch(1 0 0 / 0.05)" strokeDasharray="3 3" />
                <XAxis dataKey="t" stroke="oklch(0.7 0.03 255)" fontSize={10} />
                <YAxis stroke="oklch(0.7 0.03 255)" fontSize={10} />
                <Tooltip contentStyle={{ background: "oklch(0.18 0.05 262 / 0.95)", border: "1px solid oklch(1 0 0 / 0.12)", borderRadius: 12, fontSize: 12 }} />
                <Area type="monotone" dataKey="pressure" stroke="oklch(0.62 0.25 300)" strokeWidth={2} fill="url(#pGrad)" />
                <Area type="monotone" dataKey="temp"     stroke="oklch(0.78 0.18 200)" strokeWidth={2} fill="url(#tGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-strong rounded-2xl p-6 lg:col-span-4">
          <h3 className="mb-4 font-display text-sm font-semibold tracking-wider">EVENT LOG</h3>
          <ul className="space-y-3">
            {alerts.map((a, i) => (
              <li key={i} className="flex items-start gap-3 rounded-xl bg-secondary/40 p-3">
                {a.type === "ok"
                  ? <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-pulse" />
                  : <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-warn" />}
                <div className="min-w-0 flex-1">
                  <p className="text-xs leading-relaxed text-foreground">{a.text}</p>
                  <p className="mt-1 font-mono text-[10px] text-muted-foreground">{a.time}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="glass-strong rounded-2xl p-6 lg:col-span-12">
          <h3 className="mb-4 flex items-center gap-2 font-display text-sm font-semibold tracking-wider">
            <Droplets className="h-4 w-4 text-primary" /> FLOW RATE (m³/h)
          </h3>
          <div className="h-40">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid stroke="oklch(1 0 0 / 0.05)" strokeDasharray="3 3" />
                <XAxis dataKey="t" stroke="oklch(0.7 0.03 255)" fontSize={10} />
                <YAxis stroke="oklch(0.7 0.03 255)" fontSize={10} domain={[760, 900]} />
                <Tooltip contentStyle={{ background: "oklch(0.18 0.05 262 / 0.95)", border: "1px solid oklch(1 0 0 / 0.12)", borderRadius: 12, fontSize: 12 }} />
                <Line type="monotone" dataKey="flow" stroke="oklch(0.72 0.18 160)" strokeWidth={2} dot={false} isAnimationActive={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </section>
  );
}
