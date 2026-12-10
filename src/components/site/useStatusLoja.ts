import { useEffect, useState } from "react";

import { empresa, horarios } from "@/data/empresa";
import { statusFuncionamento, type StatusFuncionamento } from "@/lib/horario";

/** Só calcula no navegador, para o servidor nunca "congelar" um horário na página. */
export function useStatusLoja(): StatusFuncionamento | null {
  const [status, setStatus] = useState<StatusFuncionamento | null>(null);

  useEffect(() => {
    const atualizar = () =>
      setStatus(statusFuncionamento(new Date(), horarios, empresa.fusoHorario));
    atualizar();
    const id = window.setInterval(atualizar, 60_000);
    return () => window.clearInterval(id);
  }, []);

  return status;
}