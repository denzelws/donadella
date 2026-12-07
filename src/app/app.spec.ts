import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { App } from './app';
import { routes } from './app.routes';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('exibe o título e o aviso de dados fictícios', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('h1')?.textContent).toContain('Anamnese capilar');
    expect(el.textContent).toContain('use apenas dados fictícios');
  });
});

describe('Rotas', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
  });

  it('redireciona a raiz para /anamnese', async () => {
    const harness = await RouterTestingHarness.create('/');
    expect(harness.routeNativeElement?.textContent).toContain('Seção 1 de 6');
  });

  it('redireciona rotas desconhecidas para /anamnese', async () => {
    const harness = await RouterTestingHarness.create('/rota-inexistente');
    expect(harness.routeNativeElement?.textContent).toContain('Seção 1 de 6');
  });

  it.each([
    ['/revisao', 'Revisão das respostas'],
    ['/conclusao', 'Conclusão'],
  ])('renderiza %s', async (url, texto) => {
    const harness = await RouterTestingHarness.create(url);
    expect(harness.routeNativeElement?.textContent).toContain(texto);
  });

  it.each(['/anamnese', '/revisao', '/conclusao'])(
    'não exibe decisão ou sugestão sobre teste de mechas em %s',
    async (url) => {
      const harness = await RouterTestingHarness.create(url);
      expect(harness.routeNativeElement?.textContent?.toLowerCase()).not.toContain('teste');
    },
  );
});
