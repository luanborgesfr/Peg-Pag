import { ExternalLink, Star } from "lucide-react";

import { empresa } from "@/data/empresa";

import { Botao } from "./Botao";
import { Reveal } from "./Reveal";

export function Avaliacoes() {
  const { nota, total, fonte } = empresa.avaliacao;
  const notaBr = nota.toFixed(1).replace(".", ",");

  return (
    <section aria-labelledby="titulo-avaliacoes" className="bg-primary text-primary-foreground">
      <Reveal className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[auto_1fr_auto] lg:gap-16 lg:py-20">
        <div className="flex items-end gap-4">
          <p className="font-display text-[clamp(5rem,12vw,8rem)] font-extrabold leading-[0.8]">
            {notaBr}
          </p>
          <div className="pb-1">
            <div
              className="relative inline-flex"
              role="img"
              aria-label={`Nota ${notaBr} de 5 estrelas`}
            >
              <div className="flex gap-1 text-primary-foreground/25">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} aria-hidden className="size-6 fill-current" />
                ))}
              </div>
              <div
                className="absolute inset-0 flex gap-1 overflow-hidden text-accent"
                style={{ width: `${(nota / 5) * 100}%` }}
              >
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} aria-hidden className="size-6 shrink-0 fill-current" />
                ))}
              </div>
            </div>
            <p className="mt-1 text-sm font-semibold text-primary-foreground/80">de 5 estrelas</p>
          </div>
        </div>

        <div>
          <h2 id="titulo-avaliacoes" className="text-3xl font-extrabold leading-tight sm:text-4xl">
            Quem compra aqui, recomenda.
          </h2>
          <p className="mt-3 max-w-xl leading-relaxed text-primary-foreground/80">
            Nota {notaBr} com {total} avaliações no {fonte}, segundo levantamento público. Os números
            podem ter mudado desde então: veja as avaliações mais recentes direto no Google.
          </p>
        </div>

        <Botao href={empresa.mapa.link} externo variante="sol">
          Ver avaliações no Google
          <ExternalLink aria-hidden />
        </Botao>
      </Reveal>
    </section>
  );
}