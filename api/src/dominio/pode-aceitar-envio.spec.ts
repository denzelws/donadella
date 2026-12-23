import { Relogio } from '../contrato/relogio';
import { podeAceitarEnvio } from './pode-aceitar-envio';

function relogioEm(iso: string): Relogio {
  return { agora: () => new Date(iso) };
}

describe('podeAceitarEnvio', () => {
  it('aceita envio com token valido e ainda nao usado', () => {
    const token = {
      emitidoEm: new Date('2026-01-01T12:00:00.000Z'),
      usado: false,
    };

    expect(podeAceitarEnvio(token, relogioEm('2026-01-01T12:00:00.000Z'))).toBe(
      true,
    );
  });

  it('recusa segundo envio com token ja usado', () => {
    const token = {
      emitidoEm: new Date('2026-01-01T12:00:00.000Z'),
      usado: true,
    };

    expect(podeAceitarEnvio(token, relogioEm('2026-01-02T12:00:00.000Z'))).toBe(
      false,
    );
  });

  it('recusa envio com token expirado', () => {
    const token = {
      emitidoEm: new Date('2026-01-01T12:00:00.000Z'),
      usado: false,
    };

    expect(podeAceitarEnvio(token, relogioEm('2026-01-09T12:00:00.000Z'))).toBe(
      false,
    );
  });

  it('aceita envio no limite exato de 7 dias', () => {
    const token = {
      emitidoEm: new Date('2026-01-01T12:00:00.000Z'),
      usado: false,
    };

    expect(podeAceitarEnvio(token, relogioEm('2026-01-08T12:00:00.000Z'))).toBe(
      true,
    );
  });

  it('recusa envio 1 ms depois de 7 dias', () => {
    const token = {
      emitidoEm: new Date('2026-01-01T12:00:00.000Z'),
      usado: false,
    };

    expect(podeAceitarEnvio(token, relogioEm('2026-01-08T12:00:00.001Z'))).toBe(
      false,
    );
  });

  it('recusa envio quando o relogio e anterior a emissao', () => {
    const token = {
      emitidoEm: new Date('2026-01-01T12:00:00.000Z'),
      usado: false,
    };

    expect(podeAceitarEnvio(token, relogioEm('2026-01-01T11:59:59.999Z'))).toBe(
      false,
    );
  });
});
