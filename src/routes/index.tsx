import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Hero } from "@/components/site/Hero";
import { Solutions } from "@/components/site/Solutions";
import { OlyxAI } from "@/components/site/OlyxAI";
import { Stats } from "@/components/site/Stats";
import { Technology } from "@/components/site/Technology";
import { Testimonials } from "@/components/site/Testimonials";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "OLYX SYSTEM — Inteligência Artificial para Governos, Saúde e Empresas" },
      { name: "description", content: "Plataformas inteligentes de IA, automação e transformação digital para gestão pública, hospitais, segurança pública e empresas. Tudo integrado em um único ecossistema." },
      { property: "og:title", content: "OLYX SYSTEM — Inteligência Artificial e Transformação Digital" },
      { property: "og:description", content: "Ecossistema brasileiro de IA para gestão pública, saúde, segurança e empresas." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "OLYX SYSTEM" },
      { name: "twitter:description", content: "Transformando o futuro com Inteligência Artificial." },
    ],
    links: [
      { rel: "canonical", href: "/" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <Nav />
      <main>
        <Hero />
        <Solutions />
        <OlyxAI />
        <Stats />
        <Technology />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
