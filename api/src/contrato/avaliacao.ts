export type EstadoAvaliacao =
  | 'enviada'
  | 'em_avaliacao'
  | 'teste_indicado'
  | 'teste_registrado'
  | 'aprovada'
  | 'ajustes_solicitados'
  | 'recusada';

export type PodeTransicionarAvaliacao = (
  de: EstadoAvaliacao,
  para: EstadoAvaliacao,
) => boolean;
