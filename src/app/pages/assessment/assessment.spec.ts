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
  const fillInput = async (id: string, value: string) => {
    const input = element().querySelector(`#${id}`) as HTMLInputElement;
    input.value = value;
    input.dispatchEvent(new Event('input'));
    await harness.fixture.whenStable();
  };
  const fillIdentification = async () => {
    await fillInput('fullName', 'Maria Silva');
    await fillInput('whatsapp', '(11) 98765-4321');
  };
  const clickRadio = async (index: number) => {
    const radios = element().querySelectorAll('input[type="radio"]');
    (radios[index] as HTMLInputElement).click();
    await harness.fixture.whenStable();
  };
  const fillHistory = async () => {
    await clickRadio(3);
    const checkbox = element().querySelector(
      'input[type="checkbox"]',
    ) as HTMLInputElement;
    checkbox.click();
    await harness.fixture.whenStable();
  };

  beforeEach(async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    harness = await RouterTestingHarness.create('/anamnese');
  });

  it('shows the step and the first section title', () => {
    expect(element().textContent).toContain('Etapa 1 de 6');
    expect(element().querySelector('h2')?.textContent).toContain(SECTIONS[0].title);
    expect(element().querySelector('[role=progressbar]')?.getAttribute('aria-valuemax')).toBe('100');
  });

  it('disables the back button on the first section', () => {
    expect(findButton('Voltar').disabled).toBe(true);
  });

  it('blocks next on empty identification with plain-language errors', async () => {
    await clickButton('Próxima');
    expect(element().textContent).toContain('Etapa 1 de 6');
    expect(element().textContent).toContain('Conte pra gente o seu nome.');
  });

  it('blocks next on invalid whatsapp', async () => {
    await fillInput('fullName', 'Maria Silva');
    await fillInput('whatsapp', '123');
    await clickButton('Próxima');
    expect(element().textContent).toContain('Etapa 1 de 6');
    expect(element().textContent).toContain('Confira o número com DDD');
  });

  it('moves forward and back between sections', async () => {
    await fillIdentification();
    await clickButton('Próxima');
    expect(element().textContent).toContain('Etapa 2 de 6');
    expect(element().querySelector('h2')?.textContent).toContain(SECTIONS[1].title);

    await clickButton('Voltar');
    expect(element().textContent).toContain('Etapa 1 de 6');
  });

  it('keeps identification answers when going back', async () => {
    await fillIdentification();
    await clickButton('Próxima');
    await clickButton('Voltar');
    expect((element().querySelector('#fullName') as HTMLInputElement).value).toBe('Maria Silva');
    expect((element().querySelector('#whatsapp') as HTMLInputElement).value).toBe(
      '(11) 98765-4321',
    );
  });

  it('blocks next on history without a selected period', async () => {
    await fillIdentification();
    await clickButton('Próxima');
    expect(element().textContent).toContain('Etapa 2 de 6');
    await clickButton('Próxima');
    expect(element().textContent).toContain('Etapa 2 de 6');
    expect(element().textContent).toContain('Escolha uma opção para continuar.');
  });

  it('requires a procedure when there was a previous chemical', async () => {
    await fillIdentification();
    await clickButton('Próxima');
    await clickRadio(1);
    await clickButton('Próxima');
    expect(element().textContent).toContain('Etapa 2 de 6');
    expect(element().textContent).toContain('Marque ao menos um procedimento.');
  });

  it('accepts "never" alone and keeps history answers when going back', async () => {
    await fillIdentification();
    await clickButton('Próxima');
    await clickRadio(0);
    await clickButton('Próxima');
    expect(element().textContent).toContain('Etapa 3 de 6');
    await clickButton('Voltar');
    const radios = element().querySelectorAll('input[type="radio"]');
    expect((radios[0] as HTMLInputElement).checked).toBe(true);
  });

  const fillHealth = async () => {
    await clickRadio(0);
    const radios = element().querySelectorAll('input[type="radio"]');
    (radios[2] as HTMLInputElement).click();
    await harness.fixture.whenStable();
  };

  it('blocks next on health without any selection', async () => {
    await fillIdentification();
    await clickButton('Próxima');
    await fillHistory();
    await clickButton('Próxima');
    expect(element().textContent).toContain('Etapa 3 de 6');
    await clickButton('Próxima');
    expect(element().textContent).toContain('Etapa 3 de 6');
    expect(element().textContent).toContain('Escolha uma opção para continuar.');
  });

  it('requires allergy types when there are allergies', async () => {
    await fillIdentification();
    await clickButton('Próxima');
    await fillHistory();
    await clickButton('Próxima');
    await clickRadio(1);
    await clickButton('Próxima');
    expect(element().textContent).toContain('Etapa 3 de 6');
    expect(element().textContent).toContain('Marque ao menos um produto.');
  });

  it('advances with "no" allergies and keeps health answers when going back', async () => {
    await fillIdentification();
    await clickButton('Próxima');
    await fillHistory();
    await clickButton('Próxima');
    await fillHealth();
    await clickButton('Próxima');
    expect(element().textContent).toContain('Etapa 4 de 6');
    await clickButton('Voltar');
    const radios = element().querySelectorAll('input[type="radio"]');
    expect((radios[0] as HTMLInputElement).checked).toBe(true);
    expect((radios[2] as HTMLInputElement).checked).toBe(true);
  });

  it('blocks next when the health note exceeds 500 characters', async () => {
    await fillIdentification();
    await clickButton('Próxima');
    await fillHistory();
    await clickButton('Próxima');
    await clickRadio(0);
    await clickRadio(2);
    await fillInput('healthNote', 'x'.repeat(501));
    await clickButton('Próxima');
    expect(element().textContent).toContain('Etapa 3 de 6');
    expect(element().textContent).toContain('Resuma em até 500 caracteres.');
    expect(element().textContent).toContain('501/500');
  });

  it('goes to the review page from the last section', async () => {
    await fillIdentification();
    await clickButton('Próxima');
    await fillHistory();
    await clickButton('Próxima');
    await fillHealth();
    for (let i = 0; i < SECTIONS.length - 3; i++) await clickButton('Próxima');
    expect(element().textContent).toContain('Etapa 6 de 6');

    await clickButton('Revisar respostas');
    expect(TestBed.inject(Router).url).toBe('/revisao');
  });
});
