export type SectionId =
  | 'identification'
  | 'history'
  | 'health'
  | 'careHabits'
  | 'hairConcerns'
  | 'hairCharacteristics';

export interface AssessmentSection {
  id: SectionId;
  /** Display title in pt-BR (docs/03-fluxo-e-secoes.md). */
  title: string;
}

/** Order defined in docs/03-fluxo-e-secoes.md. */
export const SECTIONS: readonly AssessmentSection[] = [
  { id: 'identification', title: 'Identificação e contato' },
  { id: 'history', title: 'Histórico capilar e químicas' },
  { id: 'health', title: 'Saúde, couro cabeludo e alergias' },
  { id: 'careHabits', title: 'Hábitos: calor, hidratação e reconstrução' },
  { id: 'hairConcerns', title: 'Problemas capilares e procedimento desejado' },
  { id: 'hairCharacteristics', title: 'Tipo e características do cabelo' },
];

/** Answers of one section; fields are typed by the step implementing it (P1–P6). */
export type SectionAnswers = Record<string, unknown>;

export type AssessmentDraft = Record<SectionId, SectionAnswers>;

export function createEmptyDraft(): AssessmentDraft {
  return {
    identification: {},
    history: {},
    health: {},
    careHabits: {},
    hairConcerns: {},
    hairCharacteristics: {},
  };
}
