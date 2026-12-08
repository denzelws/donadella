import { Component, inject } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { AssessmentState } from '../../assessment-state';

export const ALLERGY_OPTIONS = [
  { value: 'no', label: 'Não' },
  { value: 'yes', label: 'Sim' },
];

export const ALLERGY_TYPES = [
  { value: 'coloracao', label: 'Coloração ou tintura' },
  { value: 'descolorante', label: 'Descolorante' },
  { value: 'alisante', label: 'Alisante' },
  { value: 'fragrancia', label: 'Fragrância ou perfume' },
  { value: 'latex', label: 'Látex (luvas)' },
];

export const SCALP_OPTIONS = [
  { value: 'no', label: 'Não' },
  { value: 'sometimes', label: 'Às vezes (coça ou arde)' },
  { value: 'often', label: 'Sim, com frequência' },
];

function allergyTypesValidator(control: AbstractControl): ValidationErrors | null {
  if (control.get('hasAllergies')?.value !== 'yes') return null;
  const types = control.get('allergyTypes')?.value as string[];
  return types?.length > 0 ? null : { allergyTypes: true };
}

@Component({
  selector: 'app-health-form',
  imports: [ReactiveFormsModule],
  templateUrl: './health-form.html',
  styleUrl: './health-form.css',
})
export class HealthForm {
  private readonly state = inject(AssessmentState);
  private readonly fb = inject(FormBuilder);

  protected readonly allergyOptions = ALLERGY_OPTIONS;
  protected readonly allergyTypes = ALLERGY_TYPES;
  protected readonly scalpOptions = SCALP_OPTIONS;

  readonly form = this.fb.group(
    {
      hasAllergies: ['', Validators.required],
      allergyTypes: [[] as string[]],
      scalpSensitivity: ['', Validators.required],
      healthNote: ['', Validators.maxLength(500)],
    },
    { validators: allergyTypesValidator },
  );

  constructor() {
    const saved = this.state.draft()['health'] as Record<string, unknown>;
    if (saved && Object.keys(saved).length > 0) {
      this.form.patchValue(
        {
          hasAllergies: String(saved['hasAllergies'] ?? ''),
          allergyTypes: Array.isArray(saved['allergyTypes'])
            ? (saved['allergyTypes'] as string[])
            : [],
          scalpSensitivity: String(saved['scalpSensitivity'] ?? ''),
          healthNote: String(saved['healthNote'] ?? ''),
        },
        { emitEvent: false },
      );
    }
    this.form.valueChanges.subscribe((values) => {
      this.state.saveSection('health', { ...values });
    });
  }

  protected hasAllergyType(value: string): boolean {
    return (this.form.get('allergyTypes')?.value ?? []).includes(value);
  }

  protected toggleAllergyType(value: string): void {
    const current = this.form.get('allergyTypes')?.value ?? [];
    this.form
      .get('allergyTypes')
      ?.setValue(
        current.includes(value)
          ? current.filter((item) => item !== value)
          : [...current, value],
      );
    this.form.get('allergyTypes')?.markAsTouched();
  }

  protected showAllergyTypes(): boolean {
    return this.form.get('hasAllergies')?.value === 'yes';
  }

  protected showHasAllergiesError(): boolean {
    const field = this.form.get('hasAllergies');
    return !!field && field.touched && field.invalid;
  }

  protected showAllergyTypesError(): boolean {
    return (
      this.showAllergyTypes() &&
      (this.form.get('allergyTypes')?.touched || this.form.touched) &&
      this.form.hasError('allergyTypes')
    );
  }

  protected showScalpError(): boolean {
    const field = this.form.get('scalpSensitivity');
    return !!field && field.touched && field.invalid;
  }

  protected showHealthNoteError(): boolean {
    const field = this.form.get('healthNote');
    return !!field && field.touched && field.invalid;
  }

  protected get healthNoteLength(): number {
    return String(this.form.get('healthNote')?.value ?? '').length;
  }

  protected get isHealthNoteOverLimit(): boolean {
    return this.healthNoteLength > 500;
  }

  submitForNext(): boolean {
    if (this.form.valid) return true;
    this.form.markAllAsTouched();
    return false;
  }
}
