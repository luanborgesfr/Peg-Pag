import { getRouteApi, Link } from "@tanstack/react-router";
import { MapPin, Phone } from "lucide-react";

import { empresa } from "@/data/empresa";
import { exemplosDeOfertas, ofertas } from "@/data/produtos";
import { cn } from "@/lib/utils";

import { Botao } from "./Botao";
import { AvisoExemplo, ProdutoCard } from "./ProdutoCard";
import { Reveal } from "./Reveal";
import { Titulo } from "./Titulo";

const rota = getRouteApi("/");

export function Ofertas() {
  const { categoria } = rota.useSearch();

  const soExemplos = ofertas.length === 0;
  const lista = soExemplos ? (import.meta.env.DEV ? exemplosDeOfertas : []) : ofertas;
  const categorias = [...new Set(lista.flatMap((p) => (p.categoria ? [p.categoria] : [])))];
  const ativa = categoria && categorias.includes(categoria) ? categoria : undefined;
  const visiveis = ativa ? lista.filter((p) => p.categoria === ativa) : lista;

  const filtro = "rounded-full border-2 px-4 py-2 text-sm font-semibold transition-colors";
  const estado = (ligado: boolean) =>
    ligado
      ? "border-primary bg-primary text-primary-foreground"
      : "border-foreground/15 hover:border-primary hover:text-primary";

  return (
    <section id="ofertas" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
      <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <Titulo
          sobretitulo="Ofertas e promoções"
          descricao="Economia de verdade para o seu dia a dia. As ofertas mudam com frequência: ligue ou passe na loja para conhecer as que estão valendo hoje."
        >
          Ofertas especiais para você economizar.
        </Titulo>
      </Reveal>

      {lista.length > 0 ? (
        <div className="mt-10 space-y-6">
          {soExemplos ? <AvisoExemplo oQue="as ofertas" /> : null}

          {categorias.length > 1 ? (
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar ofertas por categoria">
              <Link
                to="/"
                hash="ofertas"
                replace
                resetScroll={false}
                aria-current={ativa ? undefined : "true"}
                className={cn(filtro, estado(!ativa))}
              >
                Todas
              </Link>
              {categorias.map((c) => (
                <Link
                  key={c}
                  to="/"
                  search={{ categoria: c }}
                  hash="ofertas"
                  replace
                  resetScroll={false}
                  aria-current={ativa === c ? "true" : undefined}
                  className={cn(filtro, estado(ativa === c))}
                >
                  {c}
                </Link>
              ))}
            </div>
          ) : null}

          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visiveis.map((produto) => (
              <li key={produto.id}>
                <ProdutoCard produto={produto} />
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <Reveal className="mt-10">
        <div className="relative isolate overflow-hidden rounded-[2rem] bg-brand-deep px-6 py-10 text-brand-deep-foreground sm:px-12 sm:py-12">
          <div
            aria-hidden
            className="absolute -right-16 -top-24 -z-10 size-72 rounded-full bg-primary"
          />
          <div
            aria-hidden
            className="absolute -bottom-28 right-28 -z-10 size-56 rounded-full bg-brand-orange"
          />
          <div className="grid gap-8 lg:grid-cols-[1.3fr_auto] lg:items-center">
            <div>
              <p className="font-display text-3xl font-extrabold leading-tight sm:text-4xl">
                As ofertas da vez estão esperando por você na loja.
              </p>
              <p className="mt-3 max-w-xl text-brand-deep-foreground/80">
                Venha conferir de perto ou ligue para saber o que está em promoção.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <Botao href={empresa.telefone.link} variante="sol">
                <Phone aria-hidden />
                Ligar {empresa.telefone.exibicao}
              </Botao>
              <Botao href={empresa.mapa.link} externo variante="contornoClaro">
                <MapPin aria-hidden />
                Visitar a loja
              </Botao>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}