import { Brain, Cloud, Lock, Database, BarChart3, Workflow } from "lucide-react";

const tech = [
  { i: Brain, t: "Artificial Intelligence", d: "LLMs, visão computacional e agentes autônomos." },
  { i: Cloud, t: "Cloud Computing", d: "Infra elástica, multi-região, soberana." },
  { i: Lock, t: "Cyber Security", d: "Zero Trust, criptografia ponta-a-ponta, SOC 24/7." },
  { i: Database, t: "Big Data", d: "Pipelines em tempo real e data lakes escaláveis." },
  { i: BarChart3, t: "Business Intelligence", d: "Dashboards executivos com insights preditivos." },
  { i: Workflow, t: "Automation", d: "RPA, workflows e orquestração de processos." },
];

export function Technology() {
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-xs text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" /> Tecnologia
          </div>
          <h2 className="mt-4 text-3xl font-bold sm:text-5xl">
            Stack de <span className="gradient-text">próxima geração</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Construído sobre o que há de mais avançado em IA, nuvem e segurança.
          </p>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tech.map((t) => (
            <div key={t.t} className="group relative overflow-hidden rounded-2xl glass p-6 transition hover:-translate-y-1">
              <div className="absolute inset-0 opacity-0 transition group-hover:opacity-100">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />
              </div>
              <div className="relative flex items-start gap-4">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 text-primary ring-1 ring-white/10">
                  <t.i size={22} />
                </div>
                <div>
                  <h4 className="font-semibold">{t.t}</h4>
                  <p className="mt-1 text-sm text-muted-foreground">{t.d}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
