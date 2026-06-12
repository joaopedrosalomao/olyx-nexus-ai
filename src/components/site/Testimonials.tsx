import { Quote } from "lucide-react";

const items = [
  {
    q: "A plataforma OLYX transformou a forma como entregamos serviços ao cidadão. A redução de filas e o ganho de transparência foram imediatos.",
    n: "Marcos Andrade",
    r: "Secretário de Inovação · Prefeitura Municipal",
  },
  {
    q: "O prontuário inteligente da OLYX reduziu em 40% o tempo médio de atendimento e elevou a segurança do paciente em toda a rede hospitalar.",
    n: "Dra. Renata Lima",
    r: "Diretora Clínica · Rede Hospitalar Regional",
  },
  {
    q: "Com o centro de comando integrado, ganhamos visão única sobre eventos críticos e respostas até 3x mais rápidas.",
    n: "Coronel Tavares",
    r: "Comando da Segurança Pública Estadual",
  },
];

export function Testimonials() {
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-xs text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" /> Depoimentos
          </div>
          <h2 className="mt-4 text-3xl font-bold sm:text-5xl">
            Confiada por <span className="neon-text">governos e empresas</span>
          </h2>
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {items.map((it) => (
            <figure key={it.n} className="relative rounded-2xl glass p-7">
              <Quote className="text-primary/60" size={26} />
              <blockquote className="mt-4 text-sm leading-relaxed text-foreground/90">{it.q}</blockquote>
              <figcaption className="mt-6 border-t border-white/5 pt-4">
                <div className="font-semibold">{it.n}</div>
                <div className="text-xs text-muted-foreground">{it.r}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
