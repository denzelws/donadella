export type ContaPodeEntrarNoAdmin = (
  emailDaConta: string,
  emailPermitido: string | undefined | null,
  emailVerificadoPeloGoogle: boolean,
) => boolean;
