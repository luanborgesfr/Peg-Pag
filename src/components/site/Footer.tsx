import { empresa, navegacao } from "@/data/empresa";

import { Logo } from "./Logo";

export function Footer() {
  const link = "underline-offset-4 hover:text-accent hover:underline";

  return (
    <footer className="border-t border-brand-deep-foreground/15 bg-brand-deep text-brand-deep-foreground">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1.1fr_1fr]">
        <div>
          <Logo className="h-20" />
          <p className="mt-5 font-display text-xl font-bold">{empresa.nome}</p>
          <p className="mt-2 max-w-xs leading-relaxed text-brand-deep-foreground/70">
            Qualidade, variedade e economia para o seu dia a dia. Há mais de duas décadas fazendo
            parte da sua rotina em {empresa.cidade}.
          </p>
        </div>

        <nav aria-label="Rodapé">
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Navegação</h2>
          <ul className="mt-4 space-y-2.5">
            {navegacao.map((item) => (
              <li key={item.destino}>
                <a href={item.destino} className={link}>
                  {item.rotulo}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Onde estamos</h2>
          <address className="mt-4 space-y-2.5 not-italic">
            <p>
              {empresa.enderecoLinha1}
              <br />
              {empresa.enderecoLinha2}
            </p>
            <p>
              <a href={empresa.mapa.link} target="_blank" rel="noopener noreferrer" className={link}>
                Ver no Google Maps
              </a>
            </p>
            <p>
              <a href={empresa.telefone.link} className={link}>
                {empresa.telefone.exibicao}
              </a>
            </p>
            <p>
              <a href={`mailto:${empresa.email}`} className={`${link} break-all`}>
                {empresa.email}
              </a>
            </p>
          </address>
        </div>

        <div>
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Horários</h2>
          <dl className="mt-4 space-y-2.5">
            <div className="flex justify-between gap-4">
              <dt>Segunda a sábado</dt>
              <dd className="font-semibold tabular-nums">06h às 19h</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt>Domingo</dt>
              <dd className="font-semibold tabular-nums">06h às 11h</dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="border-t border-brand-deep-foreground/15">
        <p className="mx-auto max-w-7xl px-5 py-6 text-sm text-brand-deep-foreground/60 sm:px-8">
          © {empresa.nome}. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}