import { Activity, Brain, Cpu, Database, Shield, TrendingUp } from "lucide-react";

export function DashboardMock() {
  const bars = [40, 65, 45, 78, 55, 88, 62, 95, 70, 82, 60, 90];
  return (
    <div className="relative">
      <div className="absolute -inset-6 rounded-3xl bg-gradient-to-br from-primary/20 via-accent/10 to-transparent blur-2xl" />
      <div className="relative glass-strong rounded-2xl p-4 neon-border animate-float">
        {/* Top bar */}
        <div className="flex items-center justify-between border-b border-white/5 pb-3">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-destructive/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-primary/80" />
            <span className="ml-3 font-mono text-[11px] text-muted-foreground">olyx.ai / dashboard</span>
          </div>
          <span className="font-mono text-[11px] text-primary">● live</span>
        </div>

        <div className="grid grid-cols-3 gap-3 pt-4">
          {[
            { i: Brain, k: "IA Insights", v: "1.284" },
            { i: Shield, k: "Eventos", v: "98%" },
            { i: Activity, k: "Latência", v: "42ms" },
          ].map(({ i: Icon, k, v }) => (
            <div key={k} className="glass rounded-xl p-3">
              <Icon size={14} className="text-primary" />
              <div className="mt-2 font-display text-lg font-bold">{v}</div>
              <div className="text-[10px] text-muted-foreground">{k}</div>
            </div>
          ))}
        </div>

        <div className="mt-3 glass rounded-xl p-4">
          <div className="flex items-center justify-between">
            <div className="text-xs text-muted-foreground">Processamento neural em tempo real</div>
            <TrendingUp size={14} className="text-primary" />
          </div>
          <div className="mt-3 flex h-28 items-end gap-1.5">
            {bars.map((b, i) => (
              <div
                key={i}
                className="flex-1 rounded-t bg-gradient-to-t from-primary/30 to-primary animate-pulse-glow"
                style={{ height: `${b}%`, animationDelay: `${i * 0.1}s` }}
              />
            ))}
          </div>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-3">
          <div className="glass rounded-xl p-3">
            <div className="flex items-center gap-2 text-xs">
              <Cpu size={12} className="text-accent" /> Modelos ativos
            </div>
            <div className="mt-2 space-y-1.5">
              {["OLYX-GPT", "Vision-X", "SafeNet"].map((m) => (
                <div key={m} className="flex items-center justify-between font-mono text-[10px]">
                  <span className="text-muted-foreground">{m}</span>
                  <span className="text-primary">●●●●○</span>
                </div>
              ))}
            </div>
          </div>
          <div className="glass rounded-xl p-3">
            <div className="flex items-center gap-2 text-xs">
              <Database size={12} className="text-accent" /> Ingestão
            </div>
            <div className="mt-3 font-display text-2xl font-bold gradient-text">2.4 TB</div>
            <div className="text-[10px] text-muted-foreground">processados nas últimas 24h</div>
          </div>
        </div>
      </div>

      {/* Floating chips */}
      <div className="absolute -left-6 top-10 glass-strong rounded-xl px-3 py-2 text-xs animate-float" style={{ animationDelay: "1s" }}>
        <span className="neon-text font-mono">+ 42%</span> eficiência
      </div>
      <div className="absolute -right-4 bottom-12 glass-strong rounded-xl px-3 py-2 text-xs animate-float" style={{ animationDelay: "2s" }}>
        <span className="text-accent font-mono">Compliance</span> LGPD ✓
      </div>
    </div>
  );
}
