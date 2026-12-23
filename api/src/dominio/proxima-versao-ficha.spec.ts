import { proximaVersaoFicha } from './proxima-versao-ficha';

describe('proximaVersaoFicha', () => {
  it('atribui versao 1 quando ainda nao existe ficha registrada', () => {
    expect(proximaVersaoFicha([])).toBe(1);
  });

  it('atribui a versao seguinte a ultima ficha registrada', () => {
    expect(proximaVersaoFicha([1])).toBe(2);
  });

  it('atribui a versao seguinte mesmo com versoes fora de ordem', () => {
    expect(proximaVersaoFicha([2, 1])).toBe(3);
  });

  it('nunca reutiliza uma versao ja registrada', () => {
    const versoesRegistradas = [1, 2, 3];
    const proxima = proximaVersaoFicha(versoesRegistradas);

    expect(proxima).toBe(4);
    expect(versoesRegistradas).toEqual([1, 2, 3]);
    expect(versoesRegistradas).not.toContain(proxima);
  });
});
