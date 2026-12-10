import { cn } from "@/lib/utils";

import { useStatusLoja } from "./useStatusLoja";

export function StatusLoja({ className }: { className?: string }) {
  const status = useStatusLoja();
  if (!status) return null;

  return (
    <p
      role="status"
      className={cn("inline-flex items-center gap-2.5 text-sm font-semibold", className)}
    >
      <span
        aria-hidden
        className={cn(
          "size-2.5 rounded-full",
          status.aberto ? "bg-success" : "bg-brand-orange",
        )}
      />
      {status.mensagem}
    </p>
  );
}