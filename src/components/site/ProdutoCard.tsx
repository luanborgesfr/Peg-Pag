import type { Produto } from "@/data/produtos";

const moeda = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

function dataBr(iso: string): string {
  const [ano = "", mes = "", dia = ""] = iso.split("-");
  return `${dia}/${mes}/${ano}`;
}

export function ProdutoCard({ produto }: { produto: Produto }) {
  const emOferta = produto.precoPromocional !== undefined;
  const detalhes = [produto.marca, produto.unidade].filter(Boolean).join(" · ");

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-soft transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-lift">
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        {produto.imagem ? (
          <img
            src={produto.imagem}
            alt={produto.exemplo ? "" : produto.nome}
            loading="lazy"
            width={1120}
            height={840}
            className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : null}
        {produto.etiqueta ? (
          <span className="absolute left-4 top-4 rounded-full bg-brand-orange px-3 py-1 text-xs font-bold uppercase tracking-wide text-brand-orange-foreground">
            {produto.etiqueta}
          </span>
        ) : null}
        {produto.exemplo ? (
          <span className="absolute right-4 top-4 rounded-full bg-brand-deep px-3 py-1 text-xs font-bold uppercase tracking-wide text-brand-deep-foreground">
            Exemplo
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col p-5">
        {produto.categoria ? (
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">
            {produto.categoria}
          </p>
        ) : null}
        <h3 className="mt-1.5 text-xl font-bold leading-tight">{produto.nome}</h3>
        {detalhes ? <p className="mt-1 text-sm text-muted-foreground">{detalhes}</p> : null}
        {produto.descricao ? (
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{produto.descricao}</p>
        ) : null}

        <div className="mt-auto pt-5">
          {emOferta && produto.precoPromocional !== undefined ? (
            <div className="flex items-end justify-between gap-3">
              <div>
                {produto.preco !== undefined ? (
                  <p className="text-sm text-muted-foreground">
                    de <s>{moeda.format(produto.preco)}</s> por
                  </p>
                ) : null}
                <p className="font-display text-3xl font-extrabold leading-none text-primary">
                  {moeda.format(produto.precoPromocional)}
                </p>
              </div>
              {produto.validoAte ? (
                <p className="text-right text-xs text-muted-foreground">
                  Válido até
                  <br />
                  {dataBr(produto.validoAte)}
                </p>
              ) : null}
            </div>
          ) : produto.preco !== undefined ? (
            <p className="font-display text-3xl font-extrabold leading-none text-primary">
              {moeda.format(produto.preco)}
            </p>
          ) : (
            <p className="text-sm font-semibold text-muted-foreground">Consulte o preço na loja</p>
          )}
        </div>
      </div>
    </article>
  );
}

export function AvisoExemplo({ oQue }: { oQue: string }) {
  return (
    <p className="rounded-2xl border-2 border-dashed border-brand-orange bg-brand-orange/10 px-5 py-4 text-sm leading-relaxed text-foreground">
      <strong className="font-bold">Exemplos de layout.</strong> Os cartões abaixo mostram como{" "}
      {oQue} vão aparecer. Eles só são exibidos durante a edição do site: não aparecem no site
      publicado e não são produtos nem preços reais.
    </p>
  );
}