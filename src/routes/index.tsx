import { createFileRoute } from "@tanstack/react-router";

import { Avaliacoes } from "@/components/site/Avaliacoes";
import { Beneficios } from "@/components/site/Beneficios";
import { Categorias } from "@/components/site/Categorias";
import { Contato } from "@/components/site/Contato";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { Localizacao } from "@/components/site/Localizacao";
import { Ofertas } from "@/components/site/Ofertas";
import { Padaria } from "@/components/site/Padaria";
import { Sobre } from "@/components/site/Sobre";
import { VoltarAoTopo } from "@/components/site/VoltarAoTopo";
import { empresa } from "@/data/empresa";

const titulo = "Supermercado Peg Pag | São Miguel do Guamá – PA";
const descricao =
  "Supermercado e padaria no Centro de São Miguel do Guamá. Variedade, praticidade e economia para as suas compras, de segunda a sábado das 06h às 19h e domingo das 06h às 11h.";

// Só dados confirmados pela empresa entram nos dados estruturados.
const dadosEstruturados = {
  "@context": "https://schema.org",
  "@type": "GroceryStore",
  name: empresa.nome,
  telephone: "+55 91 3446-2994",
  email: empresa.email,
  hasMap: empresa.mapa.link,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${empresa.endereco.logradouro}, ${empresa.endereco.bairro}`,
    addressLocality: empresa.endereco.cidade,
    addressRegion: empresa.endereco.uf,
    postalCode: empresa.endereco.cep,
    addressCountry: "BR",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "06:00",
      closes: "19:00",
    },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Sunday", opens: "06:00", closes: "11:00" },
  ],
};

// A home não define og:image: a hospedagem injeta a prévia do projeto.
export const Route = createFileRoute("/")({
  // Filtro de categoria das ofertas (?categoria=Bebidas).
  validateSearch: (busca: Record<string, unknown>): { categoria?: string } => {
    const categoria = busca["categoria"];
    return typeof categoria === "string" && categoria ? { categoria } : {};
  },
  head: () => ({
    meta: [
      { title: titulo },
      { name: "description", content: descricao },
      { property: "og:title", content: titulo },
      { property: "og:description", content: descricao },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "pt_BR" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "geo.region", content: "BR-PA" },
      { name: "geo.placename", content: "São Miguel do Guamá" },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(dadosEstruturados) }],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-accent focus:px-5 focus:py-3 focus:font-semibold focus:text-accent-foreground"
      >
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <Hero />
        <Beneficios />
        <Ofertas />
        <Padaria />
        <Categorias />
        <Sobre />
        <Avaliacoes />
        <Localizacao />
        <Contato />
      </main>
      <Footer />
      <VoltarAoTopo />
    </>
  );
}