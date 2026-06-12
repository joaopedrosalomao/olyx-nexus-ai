const cols = [
  { t: "Soluções", l: ["Gestão Pública", "Saúde Digital", "Segurança Pública", "Automação Empresarial"] },
  { t: "Plataforma", l: ["OLYX AI", "Integrações", "Segurança", "Compliance LGPD"] },
  { t: "Empresa", l: ["Sobre", "Carreiras", "Imprensa", "Parceiros"] },
];

export function Footer() {
  return (
    <footer className="relative border-t border-white/5 pt-20 pb-10">
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_2fr]">
          <div>
            <div className="flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-primary text-primary-foreground font-display font-bold">O</span>
              <span className="font-display text-xl font-bold">OLYX <span className="neon-text">SYSTEM</span></span>
            </div>
            <p className="mt-4 max-w-sm text-sm text-muted-foreground">
              Inteligência Artificial · Automação · Transformação Digital. Tecnologia brasileira para governos, hospitais, segurança pública e empresas.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-3">
            {cols.map((c) => (
              <div key={c.t}>
                <h5 className="text-sm font-semibold">{c.t}</h5>
                <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                  {c.l.map((i) => (
                    <li key={i}>
                      <a href="#solutions" className="transition hover:text-primary">{i}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/5 pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} OLYX SYSTEM · Todos os direitos reservados.</p>
          <p className="font-mono">Powered by OLYX AI · Made in Brazil 🇧🇷</p>
        </div>
      </div>
    </footer>
  );
}
