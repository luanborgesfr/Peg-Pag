/**
 * Ofertas, produtos em destaque e categorias.
 * Para publicar uma oferta, adicione um item em `ofertas`. Para retirar, apague o item.
 * Nunca cadastre preço que não foi confirmado pelo supermercado.
 */
import { imagens } from "./imagens";

export type Produto = {
  id: string;
  nome: string;
  marca?: string;
  unidade?: string;
  descricao?: string;
  categoria?: string;
  imagem?: string;
  /** Preço normal, em reais. */
  preco?: number;
  /** Preço da oferta, em reais. */
  precoPromocional?: number;
  /** Texto da etiqueta, ex.: "Oferta da semana". */
  etiqueta?: string;
  /** Validade da oferta, no formato AAAA-MM-DD. */
  validoAte?: string;
  /** Item fictício, usado só para mostrar o layout durante a edição do site. */
  exemplo?: boolean;
};

/** Ofertas reais, confirmadas pelo supermercado. */
export const ofertas: Produto[] = [];

/** Produtos em destaque reais, confirmados pelo supermercado. */
export const destaques: Produto[] = [];

/**
 * Exemplos de layout: aparecem apenas durante a edição (nunca no site publicado)
 * e somente enquanto a lista real correspondente estiver vazia.
 */
export const exemplosDeOfertas: Produto[] = [
  {
    id: "exemplo-1",
    nome: "Nome do produto",
    marca: "Marca",
    unidade: "Unidade (ex.: 1 kg)",
    categoria: "Hortifruti",
    imagem: imagens.hortifruti.src,
    preco: 0,
    precoPromocional: 0,
    etiqueta: "Etiqueta da oferta",
    validoAte: "2027-01-01",
    exemplo: true,
  },
  {
    id: "exemplo-2",
    nome: "Nome do produto",
    marca: "Marca",
    unidade: "Unidade (ex.: 5 kg)",
    categoria: "Mercearia",
    imagem: imagens.mercearia.src,
    preco: 0,
    exemplo: true,
  },
  {
    id: "exemplo-3",
    nome: "Nome do produto",
    marca: "Marca",
    unidade: "Unidade (ex.: 2 L)",
    categoria: "Bebidas",
    imagem: imagens.bebidas.src,
    exemplo: true,
  },
];

export const exemplosDeDestaques: Produto[] = [
  {
    id: "destaque-exemplo-1",
    nome: "Nome do produto",
    marca: "Marca",
    descricao: "Descrição curta do produto em destaque.",
    imagem: imagens.padariaPaes.src,
    exemplo: true,
  },
  {
    id: "destaque-exemplo-2",
    nome: "Nome do produto",
    descricao: "Descrição curta do produto em destaque.",
    imagem: imagens.mercearia.src,
    exemplo: true,
  },
  {
    id: "destaque-exemplo-3",
    nome: "Nome do produto",
    marca: "Marca",
    descricao: "Descrição curta do produto em destaque.",
    imagem: imagens.bebidas.src,
    preco: 0,
    exemplo: true,
  },
];

export type Categoria = {
  id: string;
  nome: string;
  descricao: string;
  /** Categorias com foto ganham destaque na vitrine. */
  imagem?: { src: string; largura: number; altura: number };
};

/**
 * Sugestão de setores — confirme com o supermercado e ajuste a lista:
 * apague o que não existir na loja e acrescente o que faltar.
 */
export const categorias: Categoria[] = [
  {
    id: "hortifruti",
    nome: "Hortifruti",
    descricao: "Frutas, verduras e legumes para a semana.",
    imagem: imagens.hortifruti,
  },
  {
    id: "padaria",
    nome: "Padaria",
    descricao: "Pães e delícias para o café e o lanche.",
    imagem: imagens.padariaPaes,
  },
  {
    id: "mercearia",
    nome: "Mercearia",
    descricao: "O básico da despensa, do arroz ao café.",
    imagem: imagens.mercearia,
  },
  {
    id: "bebidas",
    nome: "Bebidas",
    descricao: "Opções para o dia a dia e para receber bem.",
    imagem: imagens.bebidas,
  },
  { id: "acougue", nome: "Açougue", descricao: "Carnes para o dia a dia e o fim de semana." },
  { id: "laticinios", nome: "Laticínios", descricao: "Leite, queijos, iogurtes e frios." },
  { id: "congelados", nome: "Congelados", descricao: "Praticidade para a rotina." },
  { id: "higiene", nome: "Higiene pessoal", descricao: "Cuidados para toda a família." },
  { id: "limpeza", nome: "Limpeza", descricao: "Tudo para a casa em ordem." },
  { id: "utilidades", nome: "Utilidades domésticas", descricao: "Itens úteis para o lar." },
];