import { Relogio } from '../contrato/relogio';
import { fotoDeveSerApagada } from './foto-deve-ser-apagada';

function relogioEm(iso: string): Relogio {
  return { agora: () => new Date(iso) };
}

describe('fotoDeveSerApagada', () => {
  it('nao apaga foto ainda dentro do prazo de retencao', () => {
    expect(
      fotoDeveSerApagada(
        new Date('2026-01-01T12:00:00.000Z'),
        2,
        relogioEm('2026-01-02T12:00:00.000Z'),
      ),
    ).toBe(false);
  });

  it('nao apaga foto no limite exato do prazo de retencao', () => {
    expect(
      fotoDeveSerApagada(
        new Date('2026-01-01T12:00:00.000Z'),
        2,
        relogioEm('2026-01-03T12:00:00.000Z'),
      ),
    ).toBe(false);
  });

  it('apaga foto 1 ms depois do prazo de retencao', () => {
    expect(
      fotoDeveSerApagada(
        new Date('2026-01-01T12:00:00.000Z'),
        2,
        relogioEm('2026-01-03T12:00:00.001Z'),
      ),
    ).toBe(true);
  });

  it('nao apaga quando a ficha nao tem foto', () => {
    expect(
      fotoDeveSerApagada(null, 2, relogioEm('2026-01-10T12:00:00.000Z')),
    ).toBe(false);
  });

  it('nao apaga quando o prazo de retencao nao esta configurado', () => {
    expect(
      fotoDeveSerApagada(
        new Date('2026-01-01T12:00:00.000Z'),
        0,
        relogioEm('2026-01-10T12:00:00.000Z'),
      ),
    ).toBe(false);
  });

  it('nao apaga quando o relogio e anterior a criacao da foto', () => {
    expect(
      fotoDeveSerApagada(
        new Date('2026-01-01T12:00:00.000Z'),
        2,
        relogioEm('2026-01-01T11:59:59.999Z'),
      ),
    ).toBe(false);
  });
});
