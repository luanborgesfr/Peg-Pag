import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone, type LucideIcon } from "lucide-react";

import { empresa } from "@/data/empresa";

import { Reveal } from "./Reveal";
import { Titulo } from "./Titulo";

type Canal = {
  icone: LucideIcon;
  titulo: string;
  valor: string;
  acao: string;
  href: string;
  externo?: boolean;
};

const canais: Canal[] = [
  {
    icone: Phone,
    titulo: "Telefone",
    valor: empresa.telefone.exibicao,
    acao: "Ligar agora",
    href: empresa.telefone.link,
  },
  // O WhatsApp só aparece quando o número oficial for preenchido em src/data/empresa.ts.
  ...(empresa.whatsapp
    ? [
        {
          icone: MessageCircle,
          titulo: "WhatsApp",
          valor: "Atendimento por mensagem",
          acao: "Abrir conversa",
          href: `https://wa.me/${empresa.whatsapp}`,
          externo: true,
        },
      ]
    : []),
  {
    icone: Mail,
    titulo: "E-mail",
    valor: empresa.email,
    acao: "Enviar e-mail",
    href: `mailto:${empresa.email}`,
  },
  {
    icone: MapPin,
    titulo: "Endereço",
    valor: `${empresa.enderecoLinha1}, ${empresa.cidade} – ${empresa.endereco.uf}`,
    acao: "Abrir localização",
    href: empresa.mapa.link,
    externo: true,
  },
];

export function Contato() {
  return (
    <section id="contato" className="bg-brand-deep text-brand-deep-foreground">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <Reveal>
          <Titulo
            claro
            sobretitulo="Contato"
            descricao="Tem alguma dúvida ou quer saber das ofertas? Fale com a gente pelo canal que preferir."
          >
            Fale com o Peg Pag.
          </Titulo>
        </Reveal>

        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {canais.map(({ icone: Icone, ...canal }, i) => (
            <li key={canal.titulo}>
              <Reveal atraso={i * 90} className="h-full">
                <a
                  href={canal.href}
                  {...(canal.externo ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex h-full flex-col rounded-[2rem] border border-brand-deep-foreground/15 bg-brand-deep-foreground/5 p-7 transition-[background-color,border-color,transform] duration-300 hover:-translate-y-1 hover:border-accent hover:bg-brand-deep-foreground/10"
                >
                  <span className="flex size-14 items-center justify-center rounded-2xl bg-accent text-accent-foreground">
                    <Icone aria-hidden className="size-6" />
                  </span>
                  <span className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-accent">
                    {canal.titulo}
                  </span>
                  <span className="mt-2 break-words font-display text-2xl font-bold leading-tight">
                    {canal.valor}
                  </span>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-8 font-semibold">
                    {canal.acao}
                    <ArrowUpRight
                      aria-hidden
                      className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </span>
                </a>
              </Reveal>
            </li>
          ))}
        </ul>

        <p className="mt-8 text-brand-deep-foreground/70">
          Atendimento na loja de segunda a sábado, das 06h às 19h, e aos domingos, das 06h às 11h.
        </p>
      </div>
    </section>
  );
}