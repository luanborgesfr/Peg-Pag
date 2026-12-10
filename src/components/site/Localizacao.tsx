import { Clock, MapPin, Navigation } from "lucide-react";

import { diasDaSemana, empresa, horarios } from "@/data/empresa";
import { formatarHora } from "@/lib/horario";
import { cn } from "@/lib/utils";

import { Botao } from "./Botao";
import { Reveal } from "./Reveal";
import { StatusLoja } from "./StatusLoja";
import { Titulo } from "./Titulo";
import { useStatusLoja } from "./useStatusLoja";

/** Segunda primeiro, domingo por último. */
const ordem = [1, 2, 3, 4, 5, 6, 0] as const;

export function Localizacao() {
  const status = useStatusLoja();

  return (
    <section id="localizacao" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
      <Reveal>
        <Titulo
          sobretitulo="Localização e horários"
          descricao="Estamos no Centro de São Miguel do Guamá, fácil de chegar e de portas abertas todos os dias."
        >
          Pertinho de você, no coração da cidade.
        </Titulo>
      </Reveal>

      <div className="mt-12 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <Reveal className="flex flex-col overflow-hidden rounded-[2rem] border border-border bg-card shadow-soft">
          <iframe
            title="Mapa com a localização do Supermercado Peg Pag"
            src={empresa.mapa.incorporado}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="aspect-[4/3] w-full flex-1 border-0 lg:aspect-auto lg:min-h-[26rem]"
          />
          <div className="grid gap-5 p-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:p-7">
            <address className="flex min-w-0 gap-3 not-italic">
              <MapPin aria-hidden className="mt-1 size-5 shrink-0 text-primary" />
              <span>
                <span className="block font-display text-xl font-bold leading-tight">
                  {empresa.enderecoLinha1}
                </span>
                <span className="block text-muted-foreground">{empresa.enderecoLinha2}</span>
              </span>
            </address>
            <Botao href={empresa.mapa.link} externo>
              <Navigation aria-hidden />
              Como chegar
            </Botao>
          </div>
        </Reveal>

        <Reveal atraso={120}>
          <div
            id="horarios"
            className="h-full scroll-mt-24 rounded-[2rem] bg-brand-deep p-7 text-brand-deep-foreground shadow-soft sm:p-9"
          >
            <div className="flex items-center gap-3">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
                <Clock aria-hidden className="size-5" />
              </span>
              <h3 className="text-2xl font-extrabold">Horário de funcionamento</h3>
            </div>

            <StatusLoja className="mt-5 rounded-full bg-brand-deep-foreground/10 px-4 py-2" />

            <table className="mt-5 w-full text-left">
              <caption className="sr-only">Horário de funcionamento por dia da semana</caption>
              <tbody>
                {ordem.map((dia) => {
                  const faixa = horarios[dia];
                  const hoje = status?.diaSemana === dia;
                  return (
                    <tr
                      key={dia}
                      className={cn(
                        "border-t border-brand-deep-foreground/15",
                        hoje && "text-accent",
                      )}
                    >
                      <th scope="row" className="py-3 pr-4 font-semibold">
                        {diasDaSemana[dia]}
                        {hoje ? (
                          <span className="ml-2 rounded-full bg-accent px-2 py-0.5 text-[0.65rem] font-bold uppercase tracking-wide text-accent-foreground">
                            Hoje
                          </span>
                        ) : null}
                      </th>
                      <td className="py-3 text-right font-display text-lg font-bold tabular-nums">
                        {faixa
                          ? `${formatarHora(faixa.abre)} às ${formatarHora(faixa.fecha)}`
                          : "Fechado"}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <p className="mt-5 text-sm text-brand-deep-foreground/70">
              Os horários podem mudar em feriados. Na dúvida, ligue antes de sair de casa.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}