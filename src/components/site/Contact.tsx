import { useState } from "react";
import { Mail, MapPin, Phone, Send } from "lucide-react";

export function Contact() {
  const [sent, setSent] = useState(false);
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
    (e.target as HTMLFormElement).reset();
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="contact" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4">
        <div className="relative overflow-hidden rounded-3xl glass-strong p-8 sm:p-12">
          <div className="absolute -right-32 -top-32 h-80 w-80 rounded-full bg-primary/20 blur-3xl" />
          <div className="absolute -left-24 -bottom-24 h-72 w-72 rounded-full bg-accent/20 blur-3xl" />

          <div className="relative grid gap-12 lg:grid-cols-[1fr_1.1fr]">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-xs text-muted-foreground">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" /> Contato
              </div>
              <h2 className="mt-4 text-3xl font-bold sm:text-5xl">
                Pronto para <span className="gradient-text">transformar</span> sua organização?
              </h2>
              <p className="mt-4 text-muted-foreground">
                Fale com nosso time de especialistas e descubra como a OLYX pode acelerar seu próximo capítulo digital.
              </p>

              <ul className="mt-8 space-y-4 text-sm">
                <li className="flex items-center gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-lg bg-primary/10 text-primary ring-1 ring-primary/30"><Mail size={14} /></span>
                  contato@olyxsystem.com.br
                </li>
                <li className="flex items-center gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-lg bg-primary/10 text-primary ring-1 ring-primary/30"><Phone size={14} /></span>
                  +55 (11) 4000-0000
                </li>
                <li className="flex items-center gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-lg bg-primary/10 text-primary ring-1 ring-primary/30"><MapPin size={14} /></span>
                  São Paulo · Brasília · Recife
                </li>
              </ul>
            </div>

            <form onSubmit={onSubmit} className="grid gap-4 rounded-2xl glass p-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Nome" name="name" required />
                <Field label="Email" name="email" type="email" required />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Empresa / Órgão" name="company" />
                <Field label="Telefone" name="phone" type="tel" />
              </div>
              <label className="block">
                <span className="mb-1.5 block text-xs text-muted-foreground">Mensagem</span>
                <textarea
                  name="message"
                  rows={4}
                  required
                  maxLength={1000}
                  className="w-full resize-none rounded-lg border border-white/10 bg-white/5 px-3 py-2.5 text-sm outline-none transition focus:border-primary/60 focus:ring-2 focus:ring-primary/30"
                />
              </label>
              <button type="submit" className="btn-neon inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm">
                {sent ? "Enviado ✓" : (<>Enviar mensagem <Send size={14} /></>)}
              </button>
              <p className="text-[11px] text-muted-foreground">Ao enviar, você concorda com nossa política de privacidade · LGPD.</p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({ label, name, type = "text", required }: { label: string; name: string; type?: string; required?: boolean }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs text-muted-foreground">{label}</span>
      <input
        type={type}
        name={name}
        required={required}
        maxLength={200}
        className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2.5 text-sm outline-none transition focus:border-primary/60 focus:ring-2 focus:ring-primary/30"
      />
    </label>
  );
}
