export function proximaVersaoFicha(
  versoesRegistradas: readonly number[],
): number {
  if (versoesRegistradas.length === 0) {
    return 1;
  }

  return Math.max(...versoesRegistradas) + 1;
}
