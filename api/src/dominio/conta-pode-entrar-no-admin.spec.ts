import { contaPodeEntrarNoAdmin } from './conta-pode-entrar-no-admin';

describe('contaPodeEntrarNoAdmin', () => {
  it('permite a conta cujo e-mail coincide com o e-mail permitido', () => {
    expect(
      contaPodeEntrarNoAdmin(
        'profissional.ficcao@example.test',
        'profissional.ficcao@example.test',
        true,
      ),
    ).toBe(true);
  });

  it('permite e-mails que diferem so por maiusculas', () => {
    expect(
      contaPodeEntrarNoAdmin(
        'Profissional.Ficcao@Example.Test',
        'profissional.ficcao@example.test',
        true,
      ),
    ).toBe(true);
  });

  it('permite e-mails que diferem so por espacos', () => {
    expect(
      contaPodeEntrarNoAdmin(
        '  profissional.ficcao@example.test  ',
        ' profissional.ficcao@example.test ',
        true,
      ),
    ).toBe(true);
  });

  it('recusa conta com e-mail diferente do permitido', () => {
    expect(
      contaPodeEntrarNoAdmin(
        'outra.ficcao@example.test',
        'profissional.ficcao@example.test',
        true,
      ),
    ).toBe(false);
  });

  it('recusa e-mail nao verificado pelo Google', () => {
    expect(
      contaPodeEntrarNoAdmin(
        'profissional.ficcao@example.test',
        'profissional.ficcao@example.test',
        false,
      ),
    ).toBe(false);
  });

  it('recusa quando o e-mail permitido esta vazio', () => {
    expect(
      contaPodeEntrarNoAdmin('profissional.ficcao@example.test', '', true),
    ).toBe(false);
  });

  it('recusa quando o e-mail da conta esta vazio', () => {
    expect(
      contaPodeEntrarNoAdmin('', 'profissional.ficcao@example.test', true),
    ).toBe(false);
  });

  it('recusa quando o e-mail permitido vazio coincide com a conta vazia', () => {
    expect(contaPodeEntrarNoAdmin('', '', true)).toBe(false);
  });

  it('recusa quando o e-mail permitido esta ausente', () => {
    expect(
      contaPodeEntrarNoAdmin(
        'profissional.ficcao@example.test',
        undefined,
        true,
      ),
    ).toBe(false);
  });

  it('recusa quando o e-mail permitido e nulo', () => {
    expect(
      contaPodeEntrarNoAdmin('profissional.ficcao@example.test', null, true),
    ).toBe(false);
  });
});
