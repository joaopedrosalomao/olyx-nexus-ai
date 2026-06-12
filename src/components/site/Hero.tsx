import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { NeuralBackground } from "./NeuralBackground";
import { DashboardMock } from "./DashboardMock";
import heroNeural from "@/assets/hero-neural.jpg";

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen overflow-hidden pt-32 pb-24">
      <NeuralBackground />
      <div className="relative mx-auto max-w-7xl px-4">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 rounded-full glass px-3 py-1.5 text-xs"
            >
              <span className="relative grid h-2 w-2 place-items-center">
                <span className="absolute inset-0 animate-ping rounded-full bg-primary/60" />
                <span className="h-2 w-2 rounded-full bg-primary" />
              </span>
              <Sparkles size={12} className="text-primary" />
              <span className="text-muted-foreground">Plataforma OLYX AI · v4.0 disponível</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.05 }}
              className="mt-6 text-4xl font-bold leading-[1.05] sm:text-5xl lg:text-6xl xl:text-7xl"
            >
              <span className="gradient-text">Transformando o Futuro</span>
              <br />
              <span>com </span>
              <span className="neon-text">Inteligência Artificial</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="mt-6 max-w-xl text-base text-muted-foreground sm:text-lg"
            >
              Plataformas inteligentes para Gestão Pública, Hospitais, Segurança Pública e Empresas.
              Tudo integrado em um único ecossistema de IA.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <a href="#contact" className="btn-neon inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm">
                Solicitar Demonstração <ArrowRight size={16} />
              </a>
              <a href="#solutions" className="btn-ghost-neon inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm">
                Conheça as Soluções
              </a>
            </motion.div>

            <div className="mt-12 grid max-w-lg grid-cols-3 gap-6">
              {[
                { k: "500+", v: "Órgãos atendidos" },
                { k: "12M+", v: "Cidadãos impactados" },
                { k: "99.9%", v: "Uptime garantido" },
              ].map((s) => (
                <div key={s.v}>
                  <div className="font-display text-2xl font-bold neon-text">{s.k}</div>
                  <div className="mt-1 text-xs text-muted-foreground">{s.v}</div>
                </div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-2xl glass-strong neon-border">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,oklch(0.13_0.015_250)_95%)] z-10 pointer-events-none" />
              <img
                src={heroNeural}
                alt="Núcleo de inteligência artificial OLYX conectando governo, saúde e empresas através de uma rede neural holográfica"
                width={1920}
                height={1080}
                className="w-full h-auto animate-float"
              />
              <div className="absolute inset-x-0 bottom-0 z-20 p-4">
                <DashboardMock />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
