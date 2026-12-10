/**
 * Dados do Supermercado Peg Pag — edite aqui e o site inteiro se atualiza.
 * Só entram dados confirmados pela empresa.
 */

export type FaixaHorario = { abre: string; fecha: string };

const endereco = {
  logradouro: "Av. Magalhães Barata, 138",
  bairro: "Centro",
  cidade: "São Miguel do Guamá",
  uf: "PA",
  cep: "68660-000",
};

const consultaMapa = `Supermercado Peg Pag, ${endereco.logradouro}, ${endereco.bairro}, ${endereco.cidade} - ${endereco.uf}`;

export const empresa = {
  nome: "Supermercado Peg Pag",
  nomeCurto: "Peg Pag",
  cidade: "São Miguel do Guamá",
  anoFundacao: 2001,
  endereco,
  enderecoLinha1: `${endereco.logradouro}, ${endereco.bairro}`,
  enderecoLinha2: `${endereco.cidade} – ${endereco.uf}, CEP ${endereco.cep}`,
  telefone: { exibicao: "(91) 3446-2994", link: "tel:+559134462994" },
  email: "meltda@gmail.com",
  /** Preencha com o número oficial (só dígitos, com 55 e DDD) quando o supermercado confirmar. */
  whatsapp: null as string | null,
  mapa: {
    link: "https://maps.app.goo.gl/Uv17PFv7aCnBy2Ch6",
    incorporado: `https://www.google.com/maps?q=${encodeURIComponent(consultaMapa)}&z=16&hl=pt-BR&output=embed`,
  },
  /** Números do levantamento público — não são atualizados em tempo real. */
  avaliacao: { nota: 4.2, total: 415, fonte: "Google Maps" },
  fusoHorario: "America/Belem",
} as const;

export const diasDaSemana = [
  "Domingo",
  "Segunda-feira",
  "Terça-feira",
  "Quarta-feira",
  "Quinta-feira",
  "Sexta-feira",
  "Sábado",
] as const;

const semana: FaixaHorario = { abre: "06:00", fecha: "19:00" };

/** Posição 0 = domingo … 6 = sábado. */
export const horarios: readonly FaixaHorario[] = [
  { abre: "06:00", fecha: "11:00" },
  semana,
  semana,
  semana,
  semana,
  semana,
  semana,
];

export const navegacao = [
  { rotulo: "Início", destino: "#inicio" },
  { rotulo: "Ofertas", destino: "#ofertas" },
  { rotulo: "Produtos", destino: "#produtos" },
  { rotulo: "Padaria", destino: "#padaria" },
  { rotulo: "Sobre", destino: "#sobre" },
  { rotulo: "Localização", destino: "#localizacao" },
  { rotulo: "Contato", destino: "#contato" },
] as const;