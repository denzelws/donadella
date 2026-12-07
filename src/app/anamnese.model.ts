export type SecaoId =
  | 'identificacao'
  | 'historico'
  | 'saude'
  | 'habitos'
  | 'problemas'
  | 'caracteristicas';

export interface Secao {
  id: SecaoId;
  titulo: string;
}

/** Ordem definida em docs/03-fluxo-e-secoes.md. */
export const SECOES: readonly Secao[] = [
  { id: 'identificacao', titulo: 'Identificação e contato' },
  { id: 'historico', titulo: 'Histórico capilar e químicas' },
  { id: 'saude', titulo: 'Saúde, couro cabeludo e alergias' },
  { id: 'habitos', titulo: 'Hábitos: calor, hidratação e reconstrução' },
  { id: 'problemas', titulo: 'Problemas capilares e procedimento desejado' },
  { id: 'caracteristicas', titulo: 'Tipo e características do cabelo' },
];

/** Respostas de cada seção; os campos são tipados na etapa que implementa a seção (P1–P6). */
export type RespostasSecao = Record<string, unknown>;

export type RascunhoAnamnese = Record<SecaoId, RespostasSecao>;

export function criarRascunhoVazio(): RascunhoAnamnese {
  return {
    identificacao: {},
    historico: {},
    saude: {},
    habitos: {},
    problemas: {},
    caracteristicas: {},
  };
}
