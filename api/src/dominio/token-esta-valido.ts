import { Relogio } from '../contrato/relogio';
import { TokenDeAcesso } from '../contrato/token';

const SETE_DIAS_EM_MS = 7 * 24 * 60 * 60 * 1000;

export function tokenEstaValido(
  token: TokenDeAcesso,
  relogio: Relogio,
): boolean {
  if (token.usado) {
    return false;
  }

  const idadeMs = relogio.agora().getTime() - token.emitidoEm.getTime();
  return idadeMs >= 0 && idadeMs <= SETE_DIAS_EM_MS;
}
