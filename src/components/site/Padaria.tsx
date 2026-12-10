import { ArrowRight } from "lucide-react";

import { imagens } from "@/data/imagens";

import { Botao } from "./Botao";
import { Reveal } from "./Reveal";
import { Ilustrativa, Titulo } from "./Titulo";

export function Padaria() {
  return (
    <section id="padaria" className="bg-muted">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:py-28">
        <Reveal className="relative pb-16 pr-10 sm:pr-20">
          <div className="relative overflow-hidden rounded-[2rem] shadow-lift">
            <img
              src={imagens.padariaPaes.src}
              width={imagens.padariaPaes.largura}
              height={imagens.padariaPaes.altura}
              alt="Cesta de pães franceses, pão fatiado e rosca doce sobre mesa de madeira"
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
            <Ilustrativa className="absolute left-4 top-4" />
          </div>
          <img
            src={imagens.padariaCafe.src}
            width={imagens.padariaCafe.largura}
            height={imagens.padariaCafe.altura}
            alt="Café preto com pão na chapa e fatia de bolo de milho"
            loading="lazy"
            className="absolute bottom-0 right-0 aspect-[4/5] w-2/5 -rotate-3 rounded-3xl object-cover shadow-lift ring-8 ring-muted"
          />
        </Reveal>

        <Reveal atraso={120}>
          <Titulo
            sobretitulo="Padaria"
            descricao="Conheça nosso espaço de padaria e descubra opções para acompanhar seus melhores momentos."
          >
            Um carinho especial em cada detalhe.
          </Titulo>
          <p className="mt-5 max-w-xl leading-relaxed text-muted-foreground">
            Do café da manhã ao lanche da tarde, a padaria é um dos cantinhos mais queridos do Peg Pag
            e um dos mais lembrados por quem avalia o supermercado. Passe para conhecer.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Botao href="#horarios">
              Ver horários
              <ArrowRight aria-hidden />
            </Botao>
            <Botao href="#localizacao" variante="contorno">
              Como chegar
            </Botao>
          </div>
        </Reveal>
      </div>
    </section>
  );
}