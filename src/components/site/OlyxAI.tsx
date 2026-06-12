import { Bot, MessageSquare, FileText, BarChart3, Brain, Zap, Phone, Network } from "lucide-react";
import { motion } from "framer-motion";

const features = [
  { i: Bot, t: "Assistente Virtual Corporativo", d: "Agentes especializados que automatizam atendimento e operações." },
  { i: MessageSquare, t: "Chat Inteligente", d: "Conversas naturais com contexto e memória organizacional." },
  { i: FileText, t: "Geração de Relatórios", d: "Relatórios executivos gerados automaticamente em segundos." },
  { i: BarChart3, t: "Análise de Dados", d: "Insights preditivos sobre toda a base operacional." },
  { i: Brain, t: "Machine Learning", d: "Modelos treinados para cada vertical e domínio." },
  { i: Zap, t: "Automação de Decisões", d: "Workflows que executam decisões com governança e auditoria." },
  { i: Phone, t: "Integração com WhatsApp", d: "Atendimento omnichannel direto do canal preferido do cidadão." },
  { i: Network, t: "Integração com Sistemas Legados", d: "Conectores prontos para sistemas governamentais e ERPs." },
];

export function OlyxAI() {
  return (
    <section id="ai" className="relative py-24">
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="relative mx-auto max-w-7xl px-4">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-xs text-muted-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" /> Plataforma de IA
            </div>
            <h2 className="mt-4 text-4xl font-bold sm:text-6xl">
              <span className="neon-text">OLYX</span> <span className="gradient-text">AI</span>
            </h2>
            <p className="mt-4 max-w-md text-muted-foreground">
              O cérebro da plataforma OLYX. Um conjunto de modelos, agentes e automações para acelerar todo o seu ecossistema.
            </p>

            {/* Orbit visual */}
            <div className="relative mt-10 hidden h-[340px] w-[340px] sm:block">
              <div className="absolute inset-0 grid place-items-center">
                <div className="glass-strong neon-border grid h-28 w-28 place-items-center rounded-full">
                  <Brain className="text-primary" size={36} />
                </div>
              </div>
              <div className="absolute inset-0 rounded-full border border-primary/15" />
              <div className="absolute inset-6 rounded-full border border-primary/10" />
              <div className="absolute inset-12 rounded-full border border-primary/10" />
              {[0, 1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary shadow-[0_0_18px_oklch(0.88_0.25_150/0.8)] animate-orbit"
                  style={{ animationDelay: `${i * 1.2}s`, animationDuration: `${10 + i * 2}s` }}
                />
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {features.map((f, i) => (
              <motion.div
                key={f.t}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="glass rounded-2xl p-5 transition hover:bg-white/[0.06]"
              >
                <div className="grid h-10 w-10 place-items-center rounded-lg bg-primary/10 text-primary ring-1 ring-primary/30">
                  <f.i size={18} />
                </div>
                <h4 className="mt-4 font-semibold">{f.t}</h4>
                <p className="mt-1 text-sm text-muted-foreground">{f.d}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
