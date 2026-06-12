import { Clock, Headset, Cpu, ShieldCheck } from "lucide-react";

const items = [
  { i: Clock, k: "99.9%", v: "Uptime garantido" },
  { i: Headset, k: "24/7", v: "Suporte dedicado" },
  { i: Cpu, k: "IA", v: "Integrada nativamente" },
  { i: ShieldCheck, k: "GOV", v: "Segurança governamental" },
];

export function Stats() {
  return (
    <section className="relative py-16">
      <div className="mx-auto max-w-7xl px-4">
        <div className="glass-strong rounded-3xl p-8 sm:p-12">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {items.map((it) => (
              <div key={it.v} className="flex items-start gap-4">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/30">
                  <it.i size={20} />
                </div>
                <div>
                  <div className="font-display text-3xl font-bold neon-text">{it.k}</div>
                  <div className="text-sm text-muted-foreground">{it.v}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
