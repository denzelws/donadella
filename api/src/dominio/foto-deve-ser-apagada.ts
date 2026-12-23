import { Relogio } from '../contrato/relogio';

const UM_DIA_EM_MS = 24 * 60 * 60 * 1000;

export function fotoDeveSerApagada(
  fotoCriadaEm: Date | null,
  retencaoDias: number,
  relogio: Relogio,
): boolean {
  if (fotoCriadaEm === null) {
    return false;
  }
  if (!Number.isFinite(retencaoDias) || retencaoDias <= 0) {
    return false;
  }

  const idadeMs = relogio.agora().getTime() - fotoCriadaEm.getTime();
  if (idadeMs < 0) {
    return false;
  }

  return idadeMs > retencaoDias * UM_DIA_EM_MS;
}
