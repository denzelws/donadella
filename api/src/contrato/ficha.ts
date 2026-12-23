import { Relogio } from './relogio';

export interface IdentificacaoFicha {
  readonly fullName: string;
  readonly whatsapp: string;
  readonly email: string;
}

export interface HistoryFicha {
  readonly lastChemical: string;
  readonly procedures: readonly string[];
  readonly details: string;
}

export interface HealthFicha {
  readonly hasAllergies: string;
  readonly allergyTypes: readonly string[];
  readonly scalpSensitivity: string;
  readonly healthNote: string;
}

export interface CareHabitsFicha {
  readonly heatFrequency: string;
  readonly heatTools: readonly string[];
  readonly hydration: string;
  readonly reconstruction: string;
}

export interface HairConcernsFicha {
  readonly concerns: readonly string[];
  readonly desiredProcedure: string;
}

export interface HairCharacteristicsFicha {
  readonly hairType: string;
  readonly naturalColor: string;
  readonly density: string;
  readonly texture: string;
}

export interface FotoDaFicha {
  readonly tipo: string;
  readonly tamanhoBytes: number;
}

export type FotoDeveSerApagada = (
  fotoCriadaEm: Date | null,
  retencaoDias: number,
  relogio: Relogio,
) => boolean;

export interface FichaEnviada {
  readonly identificacao: IdentificacaoFicha;
  readonly history: HistoryFicha;
  readonly health: HealthFicha;
  readonly careHabits: CareHabitsFicha;
  readonly hairConcerns: HairConcernsFicha;
  readonly hairCharacteristics: HairCharacteristicsFicha;
  readonly foto?: FotoDaFicha;
  readonly consentimento: boolean;
  readonly confirmacao: boolean;
}

export interface FichaRegistrada extends FichaEnviada {
  readonly id: string;
  readonly versao: number;
  readonly criadaEm: Date;
}

export type ProximaVersaoFicha = (
  versoesRegistradas: readonly number[],
) => number;
