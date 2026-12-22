import { Relogio } from '../contrato/relogio';
import { TokenDeAcesso } from '../contrato/token';
import { tokenEstaValido } from './token-esta-valido';

export function podeAceitarEnvio(
  token: TokenDeAcesso,
  relogio: Relogio,
): boolean {
  return tokenEstaValido(token, relogio) && token.usado === false;
}
