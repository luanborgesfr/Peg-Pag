import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function Titulo({
  sobretitulo,
  children,
  descricao,
  claro = false,
  className,
}: {
  sobretitulo: string;
  children: ReactNode;
  descricao?: ReactNode;
  claro?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("max-w-2xl", className)}>
      <p
        className={cn(
          "flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em]",
          claro ? "text-accent" : "text-primary",
        )}
      >
        <span aria-hidden className="h-0.5 w-8 rounded-full bg-brand-orange" />
        {sobretitulo}
      </p>
      <h2 className="mt-4 text-[clamp(2rem,4.2vw,3.25rem)] font-extrabold leading-[1.02]">
        {children}
      </h2>
      {descricao ? (
        <p
          className={cn(
            "mt-5 text-lg leading-relaxed",
            claro ? "text-brand-deep-foreground/80" : "text-muted-foreground",
          )}
        >
          {descricao}
        </p>
      ) : null}
    </div>
  );
}

/** Aviso discreto para fotos temporárias. */
export function Ilustrativa({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "rounded-full bg-brand-deep/75 px-2.5 py-1 text-[0.68rem] font-medium text-brand-deep-foreground backdrop-blur-sm",
        className,
      )}
    >
      Imagem ilustrativa
    </span>
  );
}