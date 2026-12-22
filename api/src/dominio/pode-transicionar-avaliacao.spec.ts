import { podeTransicionarAvaliacao } from './pode-transicionar-avaliacao';

describe('podeTransicionarAvaliacao', () => {
  it('permite enviada para em_avaliacao', () => {
    expect(podeTransicionarAvaliacao('enviada', 'em_avaliacao')).toBe(true);
  });

  it('permite em_avaliacao para aprovada', () => {
    expect(podeTransicionarAvaliacao('em_avaliacao', 'aprovada')).toBe(true);
  });

  it('permite em_avaliacao para teste_indicado', () => {
    expect(podeTransicionarAvaliacao('em_avaliacao', 'teste_indicado')).toBe(
      true,
    );
  });

  it('permite em_avaliacao para ajustes_solicitados', () => {
    expect(
      podeTransicionarAvaliacao('em_avaliacao', 'ajustes_solicitados'),
    ).toBe(true);
  });

  it('permite em_avaliacao para recusada', () => {
    expect(podeTransicionarAvaliacao('em_avaliacao', 'recusada')).toBe(true);
  });

  it('permite teste_indicado para teste_registrado', () => {
    expect(
      podeTransicionarAvaliacao('teste_indicado', 'teste_registrado'),
    ).toBe(true);
  });

  it('permite teste_registrado para aprovada', () => {
    expect(podeTransicionarAvaliacao('teste_registrado', 'aprovada')).toBe(
      true,
    );
  });

  it('permite teste_registrado para ajustes_solicitados', () => {
    expect(
      podeTransicionarAvaliacao('teste_registrado', 'ajustes_solicitados'),
    ).toBe(true);
  });

  it('permite teste_registrado para recusada', () => {
    expect(podeTransicionarAvaliacao('teste_registrado', 'recusada')).toBe(
      true,
    );
  });

  it('recusa permanecer em enviada', () => {
    expect(podeTransicionarAvaliacao('enviada', 'enviada')).toBe(false);
  });

  it('recusa qualquer transicao a partir de aprovada', () => {
    expect(podeTransicionarAvaliacao('aprovada', 'em_avaliacao')).toBe(false);
  });

  it('recusa qualquer transicao a partir de ajustes_solicitados', () => {
    expect(
      podeTransicionarAvaliacao('ajustes_solicitados', 'em_avaliacao'),
    ).toBe(false);
  });

  it('recusa qualquer transicao a partir de recusada', () => {
    expect(podeTransicionarAvaliacao('recusada', 'em_avaliacao')).toBe(false);
  });

  it('recusa ajustes a partir de teste_indicado', () => {
    expect(
      podeTransicionarAvaliacao('teste_indicado', 'ajustes_solicitados'),
    ).toBe(false);
  });

  it('recusa recusa a partir de teste_indicado', () => {
    expect(podeTransicionarAvaliacao('teste_indicado', 'recusada')).toBe(false);
  });

  it('recusa enviada direto para aprovada', () => {
    expect(podeTransicionarAvaliacao('enviada', 'aprovada')).toBe(false);
  });
});
