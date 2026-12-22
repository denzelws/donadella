function normalizarEmail(email: string): string {
  return email.trim().toLowerCase();
}

export function contaPodeEntrarNoAdmin(
  emailDaConta: string,
  emailPermitido: string | undefined | null,
  emailVerificadoPeloGoogle: boolean,
): boolean {
  if (!emailVerificadoPeloGoogle) {
    return false;
  }
  if (emailPermitido === undefined || emailPermitido === null) {
    return false;
  }

  const conta = normalizarEmail(emailDaConta);
  const permitido = normalizarEmail(emailPermitido);
  if (conta === '' || permitido === '') {
    return false;
  }
  return conta === permitido;
}
