import { useEffect, useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Activity, Gauge, Thermometer, Droplets, AlertTriangle, CheckCircle2 } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip, AreaChart, Area, CartesianGrid } from "recharts";

/**
 * CDU-04 Digital Twin Dashboard.
 * Simulated WebSocket via setInterval (replace w/ real WS in prod).
 * prefers-reduced-motion: pulses are disabled via CSS media query.
 */
type Tick = { t: string; pressure: number; temp: number; flow: number };

function useSimulatedTicks(maxPoints = 30) {
  const [data, setData] = useState<Tick[]>(() =>
    Array.from({ length: maxPoints }, (_, i) => ({
      t: `${i}s`,
      pressure: 110 + Math.random() * 10,
      temp: 340 + Math.random() * 20,
      flow: 820 + Math.random() * 60,
    }))
  );
  useEffect(() => {
    const id = setInterval(() => {
      setData((prev) => {
        const next = [...prev.slice(1), {
          t: `${parseInt(prev[prev.length - 1].t) + 1}s`,
          pressure: Math.max(95, Math.min(125, prev[prev.length - 1].pressure + (Math.random() - 0.5) * 4)),
          temp:     Math.max(320, Math.min(370, prev[prev.length - 1].temp + (Math.random() - 0.5) * 6)),
          flow:     Math.max(780, Math.min(880, prev[prev.length - 1].flow + (Math.random() - 0.5) * 12)),
        }];
        return next;
      });
    }, 1500);
    return () => clearInterval(id);
  }, []);
  return data;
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
  icon: Icon, label, value, unit, status, accent,
}: {
  icon: typeof Gauge; label: string; value: number | string; unit: string;
  status: "ok" | "warn" | "alert"; accent: string;
}) {
  return (
    <div className="glass-strong relative overflow-hidden rounded-2xl p-5">
      <div className="absolute right-0 top-0 h-24 w-24 rounded-full opacity-30 blur-2xl" style={{ background: accent }} />
      <div className="flex items-start justify-between">
        <Icon className="h-5 w-5 text-accent" />
        <StatusDot status={status} />
      </div>
      <div className="mt-4 font-mono text-3xl font-bold tabular-nums">
        {typeof value === "number" ? value.toFixed(1) : value}
        <span className="ml-1 text-sm font-normal text-muted-foreground">{unit}</span>
      </div>
      <div className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">{label}</div>
    </div>
  );
}

export function DigitalTwin() {
  const data = useSimulatedTicks();
  const latest = data[data.length - 1];

  const alerts = useMemo(() => [
    { type: "ok" as const,    text: "PS1 — منظومة فصل الغاز تعمل ضمن الحدود", time: "منذ 2 د" },
    { type: "warn" as const,  text: "Lahis Pump #02 — ارتفاع طفيف في الاهتزاز", time: "منذ 5 د" },
    { type: "ok" as const,    text: "خط الأنبوب 120 بار — ضغط مستقر", time: "منذ 8 د" },
  ], []);

  return (
    <section id="twin" className="relative mx-auto max-w-7xl px-6 py-32">
      <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
        <div>
          <div className="mb-3 inline-block rounded-full glass px-3 py-1 text-xs tracking-widest text-accent">
            03 · LIVE
          </div>
          <h2 className="font-display text-4xl font-bold md:text-5xl">
            التوأم الرقمي · <span className="text-gradient">CDU-04</span>
          </h2>
          <p className="mt-3 max-w-xl text-muted-foreground">
            مراقبة لحظية لبرج تقطير صناعي. بيانات محاكاة بمعدل 1.5s — جاهز للربط مع WebSocket حقيقي.
          </p>
        </div>
        <div className="glass flex items-center gap-3 rounded-full px-4 py-2 text-xs">
          <StatusDot status="ok" />
          <span className="font-mono">SYSTEM ONLINE</span>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-12">
        {/* Metric cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-12">
          <MetricCard icon={Gauge}       label="الضغط (Pressure)" value={latest.pressure} unit="bar"   status={latest.pressure > 120 ? "warn" : "ok"} accent="oklch(0.78 0.18 200 / 0.6)" />
          <MetricCard icon={Thermometer} label="الحرارة (Temp)"   value={latest.temp}     unit="°C"    status={latest.temp > 365 ? "warn" : "ok"}     accent="oklch(0.65 0.25 25 / 0.5)" />
          <MetricCard icon={Droplets}    label="التدفق (Flow)"    value={latest.flow}     unit="m³/h"  status="ok"                                     accent="oklch(0.62 0.25 300 / 0.5)" />
        </div>

        {/* Main chart */}
        <div className="glass-strong rounded-2xl p-6 lg:col-span-8">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="flex items-center gap-2 font-display font-semibold">
              <Activity className="h-4 w-4 text-accent" /> Pressure & Temperature Trend
            </h3>
            <div className="flex gap-3 text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-accent" /> Pressure</span>
              <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-primary" /> Temp</span>
            </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="pGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="oklch(0.78 0.18 200)" stopOpacity={0.5} />
                    <stop offset="95%" stopColor="oklch(0.78 0.18 200)" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="tGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="oklch(0.65 0.22 295)" stopOpacity={0.5} />
                    <stop offset="95%" stopColor="oklch(0.65 0.22 295)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="oklch(1 0 0 / 0.05)" strokeDasharray="3 3" />
                <XAxis dataKey="t" stroke="oklch(0.7 0.03 255)" fontSize={10} />
                <YAxis stroke="oklch(0.7 0.03 255)" fontSize={10} />
                <Tooltip
                  contentStyle={{
                    background: "oklch(0.18 0.05 262 / 0.95)",
                    border: "1px solid oklch(1 0 0 / 0.12)",
                    borderRadius: 12, fontSize: 12,
                  }}
                />
                <Area type="monotone" dataKey="pressure" stroke="oklch(0.78 0.18 200)" strokeWidth={2} fill="url(#pGrad)" />
                <Area type="monotone" dataKey="temp"     stroke="oklch(0.65 0.22 295)" strokeWidth={2} fill="url(#tGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Alerts feed */}
        <div className="glass-strong rounded-2xl p-6 lg:col-span-4">
          <h3 className="mb-4 font-display font-semibold">سجل الأحداث</h3>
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

        {/* Flow chart */}
        <div className="glass-strong rounded-2xl p-6 lg:col-span-12">
          <h3 className="mb-4 flex items-center gap-2 font-display font-semibold">
            <Droplets className="h-4 w-4 text-accent" /> Flow Rate (m³/h)
          </h3>
          <div className="h-40">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid stroke="oklch(1 0 0 / 0.05)" strokeDasharray="3 3" />
                <XAxis dataKey="t" stroke="oklch(0.7 0.03 255)" fontSize={10} />
                <YAxis stroke="oklch(0.7 0.03 255)" fontSize={10} domain={[760, 900]} />
                <Tooltip contentStyle={{ background: "oklch(0.18 0.05 262 / 0.95)", border: "1px solid oklch(1 0 0 / 0.12)", borderRadius: 12, fontSize: 12 }} />
                <Line type="monotone" dataKey="flow" stroke="oklch(0.72 0.18 160)" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </section>
  );
}
