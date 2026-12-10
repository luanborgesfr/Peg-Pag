import { ArrowRight, MapPin } from "lucide-react";

import { empresa } from "@/data/empresa";
import { imagens } from "@/data/imagens";

import { Botao } from "./Botao";
import { StatusLoja } from "./StatusLoja";
import { Ilustrativa } from "./Titulo";

export function Hero() {
  return (
    <section id="inicio" className="relative isolate overflow-hidden bg-primary bg-hero text-primary-foreground">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 pt-28 sm:px-8 sm:pt-32 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10 lg:pb-24 lg:pt-36">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/25 bg-primary-foreground/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em]">
            <span aria-hidden className="size-1.5 rounded-full bg-accent" />
            {empresa.cidade} · desde {empresa.anoFundacao}
          </p>

          <h1 className="mt-6 text-[clamp(2.6rem,6.4vw,5rem)] font-extrabold leading-[0.96]">
            Tudo o que você precisa para sua casa,{" "}
            <span className="text-accent">em um só lugar.</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-primary-foreground/85 sm:text-xl">
            Variedade, praticidade e economia para facilitar suas compras em {empresa.cidade}.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Botao href="#ofertas" variante="sol">
              Confira nossas ofertas
              <ArrowRight aria-hidden />
            </Botao>
            <Botao href="#sobre" variante="contornoClaro">
              Conheça o supermercado
            </Botao>
          </div>

          <div className="mt-10 flex flex-col gap-3 border-t border-primary-foreground/20 pt-6 text-primary-foreground/90 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-8">
            <StatusLoja />
            <a
              href="#localizacao"
              className="inline-flex items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline"
            >
              <MapPin aria-hidden className="size-4 shrink-0 text-accent" />
              {empresa.enderecoLinha1}
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="relative rotate-2 overflow-hidden rounded-[2.25rem] shadow-lift ring-4 ring-primary-foreground/15">
            <img
              src={imagens.hero.src}
              width={imagens.hero.largura}
              height={imagens.hero.altura}
              alt="Sacola e cesta de compras com frutas, verduras, pão e itens de mercearia"
              fetchPriority="high"
              className="aspect-[4/5] w-full object-cover"
            />
            <Ilustrativa className="absolute bottom-4 right-4" />
          </div>

          <div
            aria-hidden
            className="absolute -left-3 -top-5 flex size-28 -rotate-12 flex-col items-center justify-center rounded-full bg-brand-orange text-center text-brand-orange-foreground shadow-lift ring-4 ring-primary-foreground sm:-left-8 sm:size-36"
          >
            <span className="text-[0.65rem] font-bold uppercase tracking-[0.18em] sm:text-xs">Desde</span>
            <span className="font-display text-4xl font-extrabold leading-none sm:text-5xl">
              {empresa.anoFundacao}
            </span>
          </div>

          <p className="absolute -bottom-5 left-4 max-w-[15rem] -rotate-2 rounded-2xl bg-background px-5 py-3.5 font-display text-lg font-bold leading-tight text-foreground shadow-lift sm:left-0">
            Sua compra completa começa aqui.
          </p>
        </div>
      </div>
    </section>
  );
}