import { Relogio } from '../contrato/relogio';
import { tokenEstaValido } from './token-esta-valido';

function relogioEm(iso: string): Relogio {
  return { agora: () => new Date(iso) };
}

describe('tokenEstaValido', () => {
  it('aceita token nao usado no instante da emissao', () => {
    const token = {
      emitidoEm: new Date('2026-01-01T12:00:00.000Z'),
      usado: false,
    };

    expect(tokenEstaValido(token, relogioEm('2026-01-01T12:00:00.000Z'))).toBe(
      true,
    );
  });

  it('aceita token nao usado com exatamente 7 dias', () => {
    const token = {
      emitidoEm: new Date('2026-01-01T12:00:00.000Z'),
      usado: false,
    };

    expect(tokenEstaValido(token, relogioEm('2026-01-08T12:00:00.000Z'))).toBe(
      true,
    );
  });

  it('recusa token com mais de 7 dias', () => {
    const token = {
      emitidoEm: new Date('2026-01-01T12:00:00.000Z'),
      usado: false,
    };

    expect(tokenEstaValido(token, relogioEm('2026-01-08T12:00:00.001Z'))).toBe(
      false,
    );
  });

  it('recusa token no oitavo dia', () => {
    const token = {
      emitidoEm: new Date('2026-01-01T12:00:00.000Z'),
      usado: false,
    };

    expect(tokenEstaValido(token, relogioEm('2026-01-09T12:00:00.000Z'))).toBe(
      false,
    );
  });

  it('recusa token cujo relogio e anterior a emissao', () => {
    const token = {
      emitidoEm: new Date('2026-01-01T12:00:00.000Z'),
      usado: false,
    };

    expect(tokenEstaValido(token, relogioEm('2026-01-01T11:59:59.999Z'))).toBe(
      false,
    );
  });

  it('recusa token ja usado mesmo dentro dos 7 dias', () => {
    const token = {
      emitidoEm: new Date('2026-01-01T12:00:00.000Z'),
      usado: true,
    };

    expect(tokenEstaValido(token, relogioEm('2026-01-02T12:00:00.000Z'))).toBe(
      false,
    );
  });
});
