/**
 * Todas as imagens do site em um só lugar.
 * As fotos abaixo são ilustrativas (não são fotos oficiais da loja): para trocar,
 * substitua o arquivo correspondente em src/assets e mantenha a proporção indicada.
 */
import bebidas from "@/assets/bebidas_webp.png";
import hero from "@/assets/hero-compras.webp";
import hortifruti from "@/assets/hortifruti.webp";
import logo from "@/assets/logo-peg-pag.webp";
import mercearia from "@/assets/mercearia.webp";
import padariaCafe from "@/assets/padaria-cafe.webp";
import padariaPaes from "@/assets/padaria-paes.webp";
import sacola from "@/assets/sacola-compras.webp";

export const imagens = {
  /** Logo oficial enviada pelo Peg Pag. */
  logo: { src: logo, largura: 490, altura: 310 },
  hero: { src: hero, largura: 1040, altura: 1300 }, // 4:5
  padariaPaes: { src: padariaPaes, largura: 1280, altura: 960 }, // 4:3
  padariaCafe: { src: padariaCafe, largura: 880, altura: 1100 }, // 4:5
  hortifruti: { src: hortifruti, largura: 1120, altura: 840 }, // 4:3
  bebidas: { src: bebidas, largura: 1120, altura: 840 }, // 4:3
  mercearia: { src: mercearia, largura: 1120, altura: 840 }, // 4:3
  sobre: { src: sacola, largura: 880, altura: 1100 }, // 4:5
} as const;