import { imagens } from "@/data/imagens";

type LogoProps = {
  className?: string;
};

export function Logo({ className }: LogoProps) {
  return (
    <img
      src={imagens.logo.src}
      alt="Supermercado Peg Pag"
      width={imagens.logo.largura}
      height={imagens.logo.altura}
      className={`w-auto object-contain ${className ?? ""}`}
    />
  );
}
