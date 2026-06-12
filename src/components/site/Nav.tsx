import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { href: "#home", label: "Home" },
  { href: "#solutions", label: "Soluções" },
  { href: "#ai", label: "Inteligência Artificial" },
  { href: "#management", label: "Gestão Pública" },
  { href: "#healthcare", label: "Saúde" },
  { href: "#security", label: "Segurança" },
  { href: "#business", label: "Empresas" },
  { href: "#contact", label: "Contato" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? "py-2" : "py-4"}`}>
      <div className="mx-auto max-w-7xl px-4">
        <nav className={`flex items-center justify-between rounded-2xl px-4 py-3 transition-all ${scrolled ? "glass-strong" : "glass"}`}>
          <a href="#home" className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary text-primary-foreground font-display font-bold">O</span>
            <span className="font-display text-lg font-bold tracking-tight">
              OLYX <span className="neon-text">SYSTEM</span>
            </span>
          </a>

          <ul className="hidden xl:flex items-center gap-1 text-sm">
            {links.slice(0, -1).map((l) => (
              <li key={l.href}>
                <a href={l.href} className="rounded-md px-3 py-2 text-muted-foreground transition hover:text-foreground hover:bg-white/5">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden xl:block">
            <a href="#contact" className="btn-neon inline-flex items-center rounded-lg px-4 py-2 text-sm">
              Solicitar Demonstração
            </a>
          </div>

          <button aria-label="Menu" className="xl:hidden grid h-10 w-10 place-items-center rounded-lg glass" onClick={() => setOpen((v) => !v)}>
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </nav>

        {open && (
          <div className="mt-2 xl:hidden glass-strong rounded-2xl p-2 animate-in fade-in">
            <ul className="flex flex-col">
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} onClick={() => setOpen(false)} className="block rounded-lg px-4 py-3 text-sm hover:bg-white/5">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </header>
  );
}
