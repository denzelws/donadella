import { contaPodeEntrarNoAdmin } from './conta-pode-entrar-no-admin';

describe('contaPodeEntrarNoAdmin', () => {
  it('permite a conta cujo e-mail coincide com o e-mail permitido', () => {
    expect(
      contaPodeEntrarNoAdmin(
        'profissional.ficcao@example.test',
        'profissional.ficcao@example.test',
      ),
    ).toBe(true);
  });

  it('recusa conta com e-mail diferente do permitido', () => {
    expect(
      contaPodeEntrarNoAdmin(
        'outra.ficcao@example.test',
        'profissional.ficcao@example.test',
      ),
    ).toBe(false);
  });

  it('recusa quando o e-mail permitido esta vazio', () => {
    expect(contaPodeEntrarNoAdmin('profissional.ficcao@example.test', '')).toBe(
      false,
    );
  });

  it('recusa quando o e-mail permitido vazio coincide com a conta vazia', () => {
    expect(contaPodeEntrarNoAdmin('', '')).toBe(false);
  });

  it('recusa quando o e-mail permitido esta ausente', () => {
    expect(
      contaPodeEntrarNoAdmin('profissional.ficcao@example.test', undefined),
    ).toBe(false);
  });

  it('recusa quando o e-mail permitido e nulo', () => {
    expect(
      contaPodeEntrarNoAdmin('profissional.ficcao@example.test', null),
    ).toBe(false);
  });
});
