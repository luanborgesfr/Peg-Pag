import { describe, expect, it } from "vitest";

import { empresa, horarios } from "@/data/empresa";
import { statusFuncionamento } from "@/lib/horario";

// Belém fica em UTC-3 o ano todo: 10h em Belém = 13h UTC.
const em = (isoUtc: string) =>
  statusFuncionamento(new Date(isoUtc), horarios, empresa.fusoHorario);

describe("horário de funcionamento do Peg Pag", () => {
  it("segunda a sábado abre das 06h às 19h", () => {
    expect(em("2026-12-07T08:59:00Z").aberto).toBe(false); // seg 05:59
    expect(em("2026-12-07T09:00:00Z").aberto).toBe(true); // seg 06:00
    expect(em("2026-12-12T21:59:00Z").aberto).toBe(true); // sáb 18:59
    expect(em("2026-12-12T22:00:00Z").aberto).toBe(false); // sáb 19:00
  });

  it("domingo abre das 06h às 11h", () => {
    expect(em("2026-12-13T09:00:00Z").aberto).toBe(true); // dom 06:00
    expect(em("2026-12-13T13:59:00Z").aberto).toBe(true); // dom 10:59
    expect(em("2026-12-13T14:00:00Z").aberto).toBe(false); // dom 11:00
    expect(em("2026-12-13T18:00:00Z").aberto).toBe(false); // dom 15:00
  });

  it("usa o relógio de Belém, não o UTC", () => {
    // 01:00 UTC de terça ainda é segunda, 22h, em Belém.
    const status = em("2026-12-08T01:00:00Z");
    expect(status.diaSemana).toBe(1);
    expect(status.aberto).toBe(false);
    expect(status.mensagem).toBe("Fechado agora · abre amanhã às 06h");
  });

  it("informa o próximo horário", () => {
    expect(em("2026-12-07T13:00:00Z").mensagem).toBe("Aberto agora · fecha às 19h");
    expect(em("2026-12-13T13:00:00Z").mensagem).toBe("Aberto agora · fecha às 11h");
    expect(em("2026-12-07T08:00:00Z").mensagem).toBe("Fechado agora · abre hoje às 06h");
  });
});