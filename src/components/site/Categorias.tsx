import {
  Beef,
  CookingPot,
  Droplets,
  Milk,
  ShoppingBasket,
  Snowflake,
  SprayCan,
  type LucideIcon,
} from "lucide-react";

import { categorias, destaques, exemplosDeDestaques } from "@/data/produtos";

import { AvisoExemplo, ProdutoCard } from "./ProdutoCard";
import { Reveal } from "./Reveal";
import { Titulo } from "./Titulo";

const icones: Record<string, LucideIcon> = {
  acougue: Beef,
  laticinios: Milk,
  congelados: Snowflake,
  higiene: Droplets,
  limpeza: SprayCan,
  utilidades: CookingPot,
};

export function Categorias() {
  const comFoto = categorias.filter((c) => c.imagem);
  const semFoto = categorias.filter((c) => !c.imagem);

  const soExemplos = destaques.length === 0;
  const emDestaque = soExemplos ? (import.meta.env.DEV ? exemplosDeDestaques : []) : destaques;

  return (
    <section id="produtos" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
      <Reveal>
        <Titulo
          sobretitulo="Produtos"
          descricao="Do hortifruti à limpeza da casa: qualidade, variedade e economia para o seu dia a dia."
        >
          Sua compra completa começa aqui.
        </Titulo>
      </Reveal>

      <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {comFoto.map((c, i) => (
          <li key={c.id}>
            <Reveal atraso={i * 80} className="h-full">
              <article className="group relative isolate flex aspect-[4/5] h-full flex-col justify-end overflow-hidden rounded-3xl p-6 text-brand-deep-foreground shadow-soft sm:aspect-[3/4]">
                {c.imagem ? (
                  <img
                    src={c.imagem.src}
                    width={c.imagem.largura}
                    height={c.imagem.altura}
                    alt=""
                    loading="lazy"
                    className="absolute inset-0 -z-20 size-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                ) : null}
                <div
                  aria-hidden
                  className="absolute inset-0 -z-10 bg-linear-to-t from-brand-deep via-brand-deep/45 to-transparent"
                />
                <h3 className="text-2xl font-extrabold">{c.nome}</h3>
                <p className="mt-1 text-sm text-brand-deep-foreground/85">{c.descricao}</p>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>

      <ul className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {semFoto.map((c) => {
          const Icone = icones[c.id] ?? ShoppingBasket;
          return (
            <li
              key={c.id}
              className="flex items-center gap-4 rounded-3xl border border-border bg-card p-5 transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-primary"
            >
              <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-secondary text-primary">
                <Icone aria-hidden className="size-6" />
              </span>
              <div className="min-w-0">
                <h3 className="text-lg font-bold leading-tight">{c.nome}</h3>
                <p className="mt-0.5 text-sm text-muted-foreground">{c.descricao}</p>
              </div>
            </li>
          );
        })}
      </ul>
      <p className="mt-4 text-xs text-muted-foreground">Imagens ilustrativas.</p>

      {emDestaque.length > 0 ? (
        <div className="mt-20">
          <Reveal>
            <Titulo sobretitulo="Em destaque">Produtos em destaque.</Titulo>
          </Reveal>
          <div className="mt-8 space-y-6">
            {soExemplos ? <AvisoExemplo oQue="os produtos em destaque" /> : null}
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {emDestaque.map((produto) => (
                <li key={produto.id}>
                  <ProdutoCard produto={produto} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : null}
    </section>
  );
}