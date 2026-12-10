import { useEffect, useRef, type ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * Faz o conteúdo surgir suavemente quando entra na tela.
 * Sem JavaScript, ou com "reduzir movimento" ligado, o conteúdo aparece normalmente.
 */
export function Reveal({
  children,
  className,
  atraso = 0,
}: {
  children: ReactNode;
  className?: string;
  atraso?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return;

    el.dataset["reveal"] = "pending";
    const observador = new IntersectionObserver(
      (entradas) => {
        if (entradas.some((e) => e.isIntersecting)) {
          el.style.transitionDelay = `${atraso}ms`;
          el.dataset["reveal"] = "in";
          observador.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    observador.observe(el);
    return () => observador.disconnect();
  }, [atraso]);

  return (
    <div ref={ref} className={cn(className)}>
      {children}
    </div>
  );
}