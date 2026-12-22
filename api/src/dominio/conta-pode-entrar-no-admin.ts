export function contaPodeEntrarNoAdmin(
  emailDaConta: string,
  emailPermitido: string | undefined | null,
): boolean {
  if (emailPermitido === undefined || emailPermitido === null) {
    return false;
  }
  if (emailPermitido === '') {
    return false;
  }
  return emailDaConta === emailPermitido;
}
