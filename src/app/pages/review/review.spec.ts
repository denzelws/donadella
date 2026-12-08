import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { AssessmentState } from '../../assessment-state';
import { routes } from '../../app.routes';

describe('ReviewPage', () => {
  let harness: RouterTestingHarness;

  const element = () => harness.routeNativeElement as HTMLElement;
  const findButton = (label: string) =>
    Array.from(element().querySelectorAll('button')).find(
      (button) => button.textContent?.trim() === label,
    )!;
  const clickCheckbox = async (index: number) => {
    const boxes = element().querySelectorAll('input[type="checkbox"]');
    (boxes[index] as HTMLInputElement).click();
    await harness.fixture.whenStable();
  };

  beforeEach(async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    harness = await RouterTestingHarness.create('/revisao');
    const state = TestBed.inject(AssessmentState);
    state.saveSection('identification', {
      fullName: 'Maria Silva',
      whatsapp: '(11) 98765-4321',
      email: '',
    });
    state.saveSection('history', { lastChemical: 'over6', procedures: ['mechas'], details: '' });
    state.saveSection('health', { hasAllergies: 'no', allergyTypes: [], scalpSensitivity: 'sometimes', healthNote: '' });
    state.saveSection('careHabits', { heatFrequency: 'never', heatTools: [], hydration: 'weekly', reconstruction: 'monthly' });
    state.saveSection('hairConcerns', { concerns: ['queda'], desiredProcedure: 'mechas' });
    state.saveSection('hairCharacteristics', { hairType: 'ondulado', naturalColor: 'castanho-claro', density: 'medio', texture: 'medios' });
    await harness.fixture.whenStable();
  });

  it('shows all seeded answers with readable labels', () => {
    const text = element().textContent ?? '';
    expect(text).toContain('Maria Silva');
    expect(text).toContain('(11) 98765-4321');
    expect(text).toContain('Mais de 6 meses');
    expect(text).toContain('Mechas, luzes ou descoloração');
    expect(text).toContain('Ondulado');
    expect(text).toContain('Castanho claro');
  });

  it('marks the privacy text as demonstrative', () => {
    expect(element().textContent).toContain('sem valor jurídico');
  });

  it('keeps Concluir disabled until privacy and confirmation are accepted', async () => {
    expect(findButton('Concluir').disabled).toBe(true);
    await clickCheckbox(0);
    expect(findButton('Concluir').disabled).toBe(true);
    await clickCheckbox(1);
    expect(findButton('Concluir').disabled).toBe(false);
  });

  it('edits a section back in the form', async () => {
    const editButtons = Array.from(element().querySelectorAll('button')).filter((button) =>
      button.textContent?.trim().startsWith('Editar'),
    );
    editButtons[0].click();
    await harness.fixture.whenStable();
    expect(TestBed.inject(Router).url).toBe('/anamnese');
    expect(element().textContent).toContain('Etapa 1 de 6');
  });

  it('concludes and shows the completion screen without persistence claims', async () => {
    await clickCheckbox(0);
    await clickCheckbox(1);
    findButton('Concluir').click();
    await harness.fixture.whenStable();
    expect(TestBed.inject(Router).url).toBe('/conclusao');
    const text = element().textContent ?? '';
    expect(text).toContain('Ficha recebida');
    expect(text).toContain('nada foi enviado nem guardado');
    expect(text).not.toContain('teste');
  });
});
