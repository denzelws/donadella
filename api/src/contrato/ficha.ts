export interface IdentificacaoFicha {
  fullName: string;
  whatsapp: string;
  email: string;
}

export interface HistoryFicha {
  lastChemical: string;
  procedures: string[];
  details: string;
}

export interface HealthFicha {
  hasAllergies: string;
  allergyTypes: string[];
  scalpSensitivity: string;
  healthNote: string;
}

export interface CareHabitsFicha {
  heatFrequency: string;
  heatTools: string[];
  hydration: string;
  reconstruction: string;
}

export interface HairConcernsFicha {
  concerns: string[];
  desiredProcedure: string;
}

export interface HairCharacteristicsFicha {
  hairType: string;
  naturalColor: string;
  density: string;
  texture: string;
}

export interface FotoDaFicha {
  tipo: string;
  tamanhoBytes: number;
}

export interface Ficha {
  versao: number;
  identificacao: IdentificacaoFicha;
  history: HistoryFicha;
  health: HealthFicha;
  careHabits: CareHabitsFicha;
  hairConcerns: HairConcernsFicha;
  hairCharacteristics: HairCharacteristicsFicha;
  foto?: FotoDaFicha;
  consentimento: boolean;
  confirmacao: boolean;
}
