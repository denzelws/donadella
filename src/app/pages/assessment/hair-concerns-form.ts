import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { AssessmentState } from '../../assessment-state';

export const HAIR_CONCERN_OPTIONS = [
  { value: 'queda', label: 'Queda de cabelo' },
  { value: 'caspa', label: 'Caspa ou descamação' },
  { value: 'coceira', label: 'Coceira no couro cabeludo' },
  { value: 'oleosidade', label: 'Oleosidade excessiva' },
  { value: 'ressecamento', label: 'Ressecamento' },
  { value: 'quebra', label: 'Quebra fácil dos fios' },
  { value: 'pontas', label: 'Pontas duplas' },
  { value: 'quimica-danificada', label: 'Dano de química anterior' },
];

export const DESIRED_PROCEDURE_OPTIONS = [
  { value: 'mechas', label: 'Mechas ou luzes' },
  { value: 'coloracao', label: 'Coloração' },
  { value: 'alisamento', label: 'Alisamento ou progressiva' },
  { value: 'tratamento', label: 'Tratamento capilar' },
  { value: 'naosei', label: 'Ainda não sei' },
];

@Component({
  selector: 'app-hair-concerns-form',
  imports: [ReactiveFormsModule],
  templateUrl: './hair-concerns-form.html',
  styleUrl: './hair-concerns-form.css',
})
export class HairConcernsForm {
  private readonly state = inject(AssessmentState);
  private readonly fb = inject(FormBuilder);

  protected readonly concernOptions = HAIR_CONCERN_OPTIONS;
  protected readonly procedureOptions = DESIRED_PROCEDURE_OPTIONS;

  readonly form = this.fb.group({
    concerns: [[] as string[]],
    desiredProcedure: ['', Validators.required],
  });

  constructor() {
    const saved = this.state.draft()['hairConcerns'] as Record<string, unknown>;
    if (saved && Object.keys(saved).length > 0) {
      this.form.patchValue(
        {
          concerns: Array.isArray(saved['concerns'])
            ? (saved['concerns'] as string[])
            : [],
          desiredProcedure: String(saved['desiredProcedure'] ?? ''),
        },
        { emitEvent: false },
      );
    }
    this.form.valueChanges.subscribe((values) => {
      this.state.saveSection('hairConcerns', { ...values });
    });
  }

  protected hasConcern(value: string): boolean {
    return (this.form.get('concerns')?.value ?? []).includes(value);
  }

  protected toggleConcern(value: string): void {
    const current = this.form.get('concerns')?.value ?? [];
    this.form
      .get('concerns')
      ?.setValue(
        current.includes(value)
          ? current.filter((item) => item !== value)
          : [...current, value],
      );
    this.form.get('concerns')?.markAsTouched();
  }

  protected showProcedureError(): boolean {
    const field = this.form.get('desiredProcedure');
    return !!field && field.touched && field.invalid;
  }

  submitForNext(): boolean {
    if (this.form.valid) return true;
    this.form.markAllAsTouched();
    return false;
  }
}
