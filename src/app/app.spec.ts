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

  it('renders the title and the fictitious-data notice', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('h1')?.textContent).toContain('Anamnese capilar');
    expect(element.textContent).toContain('use apenas dados fictícios');
  });
});

describe('Routes', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
  });

  it('redirects the root to /anamnese', async () => {
    const harness = await RouterTestingHarness.create('/');
    expect(harness.routeNativeElement?.textContent).toContain('Seção 1 de 6');
  });

  it('redirects unknown routes to /anamnese', async () => {
    const harness = await RouterTestingHarness.create('/rota-inexistente');
    expect(harness.routeNativeElement?.textContent).toContain('Seção 1 de 6');
  });

  it.each([
    ['/revisao', 'Revisão das respostas'],
    ['/conclusao', 'Conclusão'],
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
