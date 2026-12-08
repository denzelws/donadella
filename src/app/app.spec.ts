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

  it('renders the Dona Della brand shell', async () => {
    const harness = await RouterTestingHarness.create('/');
    const element = harness.routeNativeElement as HTMLElement;
    const shell = element.closest('app-root')?.querySelector('app-shell') ?? element;
    expect(shell.querySelector('img[alt="Dona Della"]')).toBeTruthy();
    expect(shell.textContent).toContain('Anamnese Capilar');
  });
});

describe('Routes', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
  });

  it('redirects the root to /anamnese', async () => {
    const harness = await RouterTestingHarness.create('/');
    expect(harness.routeNativeElement?.textContent).toContain('Etapa 1 de 6');
  });

  it('redirects unknown routes to /anamnese', async () => {
    const harness = await RouterTestingHarness.create('/rota-inexistente');
    expect(harness.routeNativeElement?.textContent).toContain('Etapa 1 de 6');
  });

  it.each([
    ['/revisao', 'Ciência de privacidade'],
    ['/conclusao', 'Ficha recebida'],
  ])('renders %s', async (url, text) => {
    const harness = await RouterTestingHarness.create(url);
    expect(harness.routeNativeElement?.textContent).toContain(text);
  });

  it.each(['/anamnese', '/revisao', '/conclusao'])(
    'shows no automated decision about strand tests on %s',
    async (url) => {
      const harness = await RouterTestingHarness.create(url);
      expect(harness.routeNativeElement?.textContent?.toLowerCase()).not.toContain('teste');
    },
  );
});
