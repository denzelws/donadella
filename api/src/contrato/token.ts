import { Relogio } from './relogio';

export interface TokenDeAcesso {
  emitidoEm: Date;
  usado: boolean;
}

export type TokenEstaValido = (
  token: TokenDeAcesso,
  relogio: Relogio,
) => boolean;

export type PodeAceitarEnvio = (
  token: TokenDeAcesso,
  relogio: Relogio,
) => boolean;
