import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from '../../app.routes';
import { SECTIONS } from '../../assessment.model';

describe('AssessmentPage', () => {
  let harness: RouterTestingHarness;

  const element = () => harness.routeNativeElement as HTMLElement;
  const findButton = (label: string) =>
    Array.from(element().querySelectorAll('button')).find(
      (button) => button.textContent?.trim() === label,
    )!;
  const clickButton = async (label: string) => {
    findButton(label).click();
    await harness.fixture.whenStable();
  };

  beforeEach(async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    harness = await RouterTestingHarness.create('/anamnese');
  });

  it('shows the progress and the first section title', () => {
    expect(element().textContent).toContain('Seção 1 de 6');
    expect(element().querySelector('h2')?.textContent).toContain(SECTIONS[0].title);
    expect(element().querySelector('progress')?.getAttribute('max')).toBe('6');
  });

  it('disables the back button on the first section', () => {
    expect(findButton('Voltar').disabled).toBe(true);
  });

  it('moves forward and back between sections', async () => {
    await clickButton('Próxima');
    expect(element().textContent).toContain('Seção 2 de 6');
    expect(element().querySelector('h2')?.textContent).toContain(SECTIONS[1].title);

    await clickButton('Voltar');
    expect(element().textContent).toContain('Seção 1 de 6');
  });

  it('goes to the review page from the last section', async () => {
    for (let i = 0; i < SECTIONS.length - 1; i++) await clickButton('Próxima');
    expect(element().textContent).toContain('Seção 6 de 6');

    await clickButton('Revisar respostas');
    expect(TestBed.inject(Router).url).toBe('/revisao');
  });
});
