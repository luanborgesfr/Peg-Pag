import { Award, Clock, Croissant, MapPin, ShoppingBasket } from "lucide-react";

import { empresa } from "@/data/empresa";

const itens = [
  { icone: Award, titulo: `Tradição desde ${empresa.anoFundacao}`, texto: "Mais de duas décadas na cidade" },
  { icone: ShoppingBasket, titulo: "Variedade", texto: "Sua compra em um só lugar" },
  { icone: Croissant, titulo: "Padaria", texto: "Um espaço feito com carinho" },
  { icone: Clock, titulo: "Aberto desde as 06h", texto: "Todos os dias da semana" },
  { icone: MapPin, titulo: "No Centro", texto: "Av. Magalhães Barata, 138" },
] as const;

export function Beneficios() {
  return (
    <section aria-label="Por que comprar no Peg Pag" className="bg-accent text-accent-foreground">
      <ul className="mx-auto grid max-w-7xl gap-x-6 gap-y-5 px-5 py-7 sm:grid-cols-2 sm:px-8 lg:grid-cols-5">
        {itens.map(({ icone: Icone, titulo, texto }) => (
          <li key={titulo} className="flex items-center gap-3.5">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-accent-foreground text-accent">
              <Icone aria-hidden className="size-5" />
            </span>
            <span className="min-w-0">
              <span className="block font-display text-base font-bold leading-tight">{titulo}</span>
              <span className="block text-sm text-accent-foreground/75">{texto}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}