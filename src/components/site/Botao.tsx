import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

const estilos = cva(
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-[transform,background-color,color,box-shadow,border-color] duration-200 hover:-translate-y-0.5 active:translate-y-0 [&_svg]:size-[1.1em] [&_svg]:shrink-0",
  {
    variants: {
      variante: {
        sol: "bg-accent text-accent-foreground shadow-soft hover:bg-accent/90",
        azul: "bg-primary text-primary-foreground shadow-soft hover:bg-primary/90",
        contorno: "border-2 border-foreground/15 text-foreground hover:border-primary hover:text-primary",
        contornoClaro:
          "border-2 border-primary-foreground/40 text-primary-foreground hover:border-primary-foreground hover:bg-primary-foreground/10",
      },
      tamanho: {
        md: "px-5 py-2.5 text-sm",
        lg: "px-7 py-3.5 text-base",
      },
    },
    defaultVariants: { variante: "azul", tamanho: "lg" },
  },
);

type Props = ComponentProps<"a"> & VariantProps<typeof estilos> & { externo?: boolean };

/** Botão em forma de link: todo botão do site leva a algum lugar de verdade. */
export function Botao({ className, variante, tamanho, externo, ...props }: Props) {
  return (
    <a
      className={cn(estilos({ variante, tamanho }), className)}
      {...(externo ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...props}
    />
  );
}