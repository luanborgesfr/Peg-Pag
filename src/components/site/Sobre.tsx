import { empresa } from "@/data/empresa";
import { imagens } from "@/data/imagens";

import { Reveal } from "./Reveal";
import { Ilustrativa, Titulo } from "./Titulo";

const fatos = [
  { valor: String(empresa.anoFundacao), rotulo: "ano em que essa história começou" },
  { valor: "7 dias", rotulo: "por semana de portas abertas" },
  { valor: "Centro", rotulo: "da cidade, pertinho de você" },
] as const;

export function Sobre() {
  return (
    <section id="sobre" className="bg-muted">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20 lg:py-28">
        <Reveal className="relative mx-auto w-full max-w-sm lg:max-w-none">
          <div aria-hidden className="absolute -left-4 -top-4 h-full w-full rounded-[2rem] bg-accent" />
          <div className="relative overflow-hidden rounded-[2rem] shadow-lift">
            <img
              src={imagens.sobre.src}
              width={imagens.sobre.largura}
              height={imagens.sobre.altura}
              alt="Pessoa carregando uma sacola com verduras, frutas e pão"
              loading="lazy"
              className="aspect-[4/5] w-full object-cover"
            />
            <Ilustrativa className="absolute bottom-4 left-4" />
          </div>
        </Reveal>

        <Reveal atraso={120}>
          <Titulo sobretitulo="Sobre o Peg Pag">
            Uma história que faz parte de {empresa.cidade}.
          </Titulo>
          <div className="mt-6 max-w-xl space-y-4 text-lg leading-relaxed text-muted-foreground">
            <p>
              Há mais de duas décadas fazendo parte do dia a dia de {empresa.cidade}, o Supermercado
              Peg Pag está no Centro da cidade para atender às necessidades da sua casa.
            </p>
            <p>
              Aqui você encontra variedade para a compra do mês e para a reposição da semana, além de
              um espaço de padaria feito com carinho. Tudo o que você precisa, pertinho de você.
            </p>
          </div>

          <dl className="mt-10 grid gap-6 border-t border-foreground/10 pt-8 sm:grid-cols-3">
            {fatos.map((f) => (
              <div key={f.rotulo} className="flex flex-col-reverse">
                <dt className="mt-1.5 text-sm text-muted-foreground">{f.rotulo}</dt>
                <dd className="font-display text-4xl font-extrabold leading-none text-primary">
                  {f.valor}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}