import { Building2, HeartPulse, ShieldCheck, Briefcase, Check } from "lucide-react";
import { motion } from "framer-motion";

const cards = [
  {
    id: "management",
    icon: Building2,
    title: "Gestão Pública Inteligente",
    desc: "Modernize sua administração com plataformas integradas para municípios e órgãos públicos.",
    items: ["Portal do Cidadão", "Transparência Pública", "Recursos Humanos", "Protocolo Digital", "Ouvidoria Inteligente"],
  },
  {
    id: "healthcare",
    icon: HeartPulse,
    title: "Saúde Digital",
    desc: "Ecossistema completo para hospitais, clínicas e redes de saúde pública.",
    items: ["Prontuário Eletrônico", "Gestão Hospitalar", "Telemedicina", "Controle de Estoque", "Agendamento Inteligente"],
  },
  {
    id: "security",
    icon: ShieldCheck,
    title: "Segurança Pública",
    desc: "Centro de comando com visão computacional, analytics e resposta integrada.",
    items: ["Monitoramento Integrado", "Gestão de Ocorrências", "Dashboards Operacionais", "Centro de Comando", "Analytics com IA"],
  },
  {
    id: "business",
    icon: Briefcase,
    title: "Automação Empresarial",
    desc: "ERP, CRM e automação inteligente para empresas que escalam.",
    items: ["ERP Inteligente", "CRM", "Financeiro", "RH", "Automação de Processos"],
  },
];

export function Solutions() {
  return (
    <section id="solutions" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-xs text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" /> Soluções
          </div>
          <h2 className="mt-4 text-3xl font-bold sm:text-5xl">
            Um <span className="neon-text">ecossistema</span> para cada setor
          </h2>
          <p className="mt-4 text-muted-foreground">
            Da prefeitura ao hospital, do centro de comando ao chão de fábrica — uma plataforma única, integrada por IA.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c, i) => (
            <motion.div
              key={c.id}
              id={c.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group relative overflow-hidden rounded-2xl glass p-6 transition-all hover:-translate-y-1 hover:neon-border"
            >
              <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-primary/0 blur-3xl transition-all duration-500 group-hover:bg-primary/20" />
              <div className="relative">
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/30">
                  <c.icon size={22} />
                </div>
                <h3 className="mt-5 text-lg font-bold">{c.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{c.desc}</p>
                <ul className="mt-5 space-y-2">
                  {c.items.map((it) => (
                    <li key={it} className="flex items-center gap-2 text-sm">
                      <Check size={14} className="text-primary shrink-0" />
                      <span className="text-foreground/80">{it}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
