import type { FaixaHorario } from "@/data/empresa";

const DIAS: Record<string, number> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };

function minutos(hora: string): number {
  const [h = "0", m = "0"] = hora.split(":");
  return Number(h) * 60 + Number(m);
}

/** "06:00" -> "06h", "06:30" -> "06h30" */
export function formatarHora(hora: string): string {
  const [h = "00", m = "00"] = hora.split(":");
  return m === "00" ? `${h}h` : `${h}h${m}`;
}

export type StatusFuncionamento = {
  aberto: boolean;
  /** 0 = domingo … 6 = sábado, no fuso da loja. */
  diaSemana: number;
  mensagem: string;
};

/**
 * Diz se a loja está aberta em `agora`, sempre pelo relógio do fuso da loja,
 * e não pelo relógio de quem visita o site.
 */
export function statusFuncionamento(
  agora: Date,
  horarios: readonly FaixaHorario[],
  fusoHorario: string,
): StatusFuncionamento {
  const partes = new Intl.DateTimeFormat("en-US", {
    timeZone: fusoHorario,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(agora);
  const parte = (tipo: string) => partes.find((p) => p.type === tipo)?.value ?? "";

  const diaSemana = DIAS[parte("weekday")] ?? 0;
  const minutoAtual = Number(parte("hour")) * 60 + Number(parte("minute"));
  const hoje = horarios[diaSemana];
  const amanha = horarios[(diaSemana + 1) % 7];

  if (hoje && minutoAtual >= minutos(hoje.abre) && minutoAtual < minutos(hoje.fecha)) {
    return {
      aberto: true,
      diaSemana,
      mensagem: `Aberto agora · fecha às ${formatarHora(hoje.fecha)}`,
    };
  }
  if (hoje && minutoAtual < minutos(hoje.abre)) {
    return {
      aberto: false,
      diaSemana,
      mensagem: `Fechado agora · abre hoje às ${formatarHora(hoje.abre)}`,
    };
  }
  return {
    aberto: false,
    diaSemana,
    mensagem: amanha
      ? `Fechado agora · abre amanhã às ${formatarHora(amanha.abre)}`
      : "Fechado agora",
  };
}