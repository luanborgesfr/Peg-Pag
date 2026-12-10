/**
 * Todas as imagens do site em um só lugar.
 * As fotos abaixo são ilustrativas (não são fotos oficiais da loja): para trocar,
 * substitua o arquivo correspondente em src/assets e mantenha a proporção indicada.
 */
import bebidas from "@/assets/bebidas.webp.asset.json";
import hero from "@/assets/hero-compras.webp.asset.json";
import hortifruti from "@/assets/hortifruti.webp.asset.json";
import logo from "@/assets/logo-peg-pag.webp.asset.json";
import mercearia from "@/assets/mercearia.webp.asset.json";
import padariaCafe from "@/assets/padaria-cafe.webp.asset.json";
import padariaPaes from "@/assets/padaria-paes.webp.asset.json";
import sacola from "@/assets/sacola-compras.webp.asset.json";

export const imagens = {
  /** Logo oficial enviada pelo Peg Pag. */
  logo: { src: logo.url, largura: 490, altura: 310 },
  hero: { src: hero.url, largura: 1040, altura: 1300 }, // 4:5
  padariaPaes: { src: padariaPaes.url, largura: 1280, altura: 960 }, // 4:3
  padariaCafe: { src: padariaCafe.url, largura: 880, altura: 1100 }, // 4:5
  hortifruti: { src: hortifruti.url, largura: 1120, altura: 840 }, // 4:3
  bebidas: { src: bebidas.url, largura: 1120, altura: 840 }, // 4:3
  mercearia: { src: mercearia.url, largura: 1120, altura: 840 }, // 4:3
  sobre: { src: sacola.url, largura: 880, altura: 1100 }, // 4:5
} as const;