import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from '../../app.routes';
import { SECOES } from '../../anamnese.model';

describe('AnamnesePage', () => {
  let harness: RouterTestingHarness;

  const el = () => harness.routeNativeElement as HTMLElement;
  const botao = (texto: string) =>
    Array.from(el().querySelectorAll('button')).find((b) => b.textContent?.trim() === texto)!;
  const clicar = async (texto: string) => {
    botao(texto).click();
    await harness.fixture.whenStable();
  };

  beforeEach(async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    harness = await RouterTestingHarness.create('/anamnese');
  });

  it('mostra progresso e título da primeira seção', () => {
    expect(el().textContent).toContain('Seção 1 de 6');
    expect(el().querySelector('h2')?.textContent).toContain(SECOES[0].titulo);
    expect(el().querySelector('progress')?.getAttribute('max')).toBe('6');
  });

  it('desabilita Voltar na primeira seção', () => {
    expect(botao('Voltar').disabled).toBe(true);
  });

  it('avança e volta entre seções', async () => {
    await clicar('Próxima');
    expect(el().textContent).toContain('Seção 2 de 6');
    expect(el().querySelector('h2')?.textContent).toContain(SECOES[1].titulo);

    await clicar('Voltar');
    expect(el().textContent).toContain('Seção 1 de 6');
  });

  it('na última seção leva à revisão', async () => {
    for (let i = 0; i < SECOES.length - 1; i++) await clicar('Próxima');
    expect(el().textContent).toContain('Seção 6 de 6');

    await clicar('Revisar respostas');
    expect(TestBed.inject(Router).url).toBe('/revisao');
  });
});
