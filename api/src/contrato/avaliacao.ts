export type EstadoAvaliacao =
  | 'enviada'
  | 'em_avaliacao'
  | 'teste_indicado'
  | 'teste_registrado'
  | 'aprovada'
  | 'ajustes_solicitados'
  | 'recusada';

export type EstadoFinalAvaliacao =
  'aprovada' | 'ajustes_solicitados' | 'recusada';

export type PodeTransicionarAvaliacao = (
  de: EstadoAvaliacao,
  para: EstadoAvaliacao,
) => boolean;

export interface RegistroDeTeste {
  readonly resultado: string;
  readonly registradoEm: Date;
}

export interface DecisaoDaAvaliacao {
  readonly estadoFinal: EstadoFinalAvaliacao;
  readonly decididoPor: string;
  readonly decididoEm: Date;
}
