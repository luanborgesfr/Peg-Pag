import { Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";

import { navegacao } from "@/data/empresa";
import { cn } from "@/lib/utils";

import { Botao } from "./Botao";
import { Logo } from "./Logo";

export function Header() {
  const [rolou, setRolou] = useState(false);
  const [menuAberto, setMenuAberto] = useState(false);

  useEffect(() => {
    const aoRolar = () => setRolou(window.scrollY > 24);
    aoRolar();
    window.addEventListener("scroll", aoRolar, { passive: true });
    return () => window.removeEventListener("scroll", aoRolar);
  }, []);

  useEffect(() => {
    if (!menuAberto) return;
    const aoTeclar = (e: KeyboardEvent) => e.key === "Escape" && setMenuAberto(false);
    window.addEventListener("keydown", aoTeclar);
    return () => window.removeEventListener("keydown", aoTeclar);
  }, [menuAberto]);

  const solido = rolou || menuAberto;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,color] duration-300",
        solido
          ? "bg-background/95 text-foreground shadow-soft backdrop-blur-md"
          : "bg-transparent text-primary-foreground",
      )}
    >
      <div
        className={cn(
          "mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 transition-[padding] duration-300 sm:px-8",
          solido ? "py-2.5" : "py-4",
        )}
      >
        <a href="#inicio" className="shrink-0 rounded-xl" aria-label="Supermercado Peg Pag — início">
          <Logo className={cn("transition-[height] duration-300", solido ? "h-12" : "h-16")} />
        </a>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navegacao.map((item) => (
              <li key={item.destino}>
                <a
                  href={item.destino}
                  className={cn(
                    "rounded-full px-3.5 py-2 text-sm font-semibold transition-colors",
                    solido
                      ? "hover:bg-secondary hover:text-primary"
                      : "hover:bg-primary-foreground/15",
                  )}
                >
                  {item.rotulo}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Botao href="#contato" variante="sol" tamanho="md" className="hidden sm:inline-flex">
            <Phone aria-hidden />
            Fale conosco
          </Botao>
          <button
            type="button"
            className={cn(
              "inline-flex size-11 items-center justify-center rounded-full border-2 transition-colors lg:hidden",
              solido
                ? "border-foreground/15 hover:border-primary hover:text-primary"
                : "border-primary-foreground/40 hover:bg-primary-foreground/10",
            )}
            aria-expanded={menuAberto}
            aria-controls="menu-mobile"
            aria-label={menuAberto ? "Fechar menu" : "Abrir menu"}
            onClick={() => setMenuAberto((v) => !v)}
          >
            {menuAberto ? <X aria-hidden className="size-5" /> : <Menu aria-hidden className="size-5" />}
          </button>
        </div>
      </div>

      <nav
        id="menu-mobile"
        aria-label="Menu"
        hidden={!menuAberto}
        className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-border bg-background px-5 pb-6 pt-2 lg:hidden"
      >
        <ul className="divide-y divide-border">
          {navegacao.map((item) => (
            <li key={item.destino}>
              <a
                href={item.destino}
                onClick={() => setMenuAberto(false)}
                className="block py-3.5 font-display text-xl font-bold text-foreground hover:text-primary"
              >
                {item.rotulo}
              </a>
            </li>
          ))}
        </ul>
        <Botao
          href="#contato"
          variante="sol"
          className="mt-5 w-full"
          onClick={() => setMenuAberto(false)}
        >
          <Phone aria-hidden />
          Fale conosco
        </Botao>
      </nav>
    </header>
  );
}