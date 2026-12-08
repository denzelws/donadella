import { Component, inject } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { AssessmentState } from '../../assessment-state';

export const HEAT_FREQUENCY_OPTIONS = [
  { value: 'never', label: 'Nunca' },
  { value: 'rarely', label: 'Raramente' },
  { value: 'weekly', label: 'Toda semana' },
  { value: 'daily', label: 'Quase todo dia' },
];

export const HEAT_TOOL_OPTIONS = [
  { value: 'prancha', label: 'Prancha' },
  { value: 'secador', label: 'Secador' },
  { value: 'modelador', label: 'Modelador' },
  { value: 'difusor', label: 'Difusor' },
];

export const HYDRATION_OPTIONS = [
  { value: 'never', label: 'Nunca' },
  { value: 'rarely', label: 'Raramente' },
  { value: 'monthly', label: '1x por mês' },
  { value: 'weekly', label: 'Toda semana' },
];

export const RECONSTRUCTION_OPTIONS = [
  { value: 'never', label: 'Nunca fiz' },
  { value: 'rarely', label: 'Raramente' },
  { value: 'monthly', label: '1x por mês' },
  { value: 'biweekly', label: 'A cada 15 dias ou mais' },
];

function heatToolsValidator(control: AbstractControl): ValidationErrors | null {
  const frequency = control.get('heatFrequency')?.value as string;
  if (!frequency || frequency === 'never') return null;
  const tools = control.get('heatTools')?.value as string[];
  return tools?.length > 0 ? null : { heatTools: true };
}

@Component({
  selector: 'app-care-habits-form',
  imports: [ReactiveFormsModule],
  templateUrl: './care-habits-form.html',
  styleUrl: './care-habits-form.css',
})
export class CareHabitsForm {
  private readonly state = inject(AssessmentState);
  private readonly fb = inject(FormBuilder);

  protected readonly heatFrequencyOptions = HEAT_FREQUENCY_OPTIONS;
  protected readonly heatToolOptions = HEAT_TOOL_OPTIONS;
  protected readonly hydrationOptions = HYDRATION_OPTIONS;
  protected readonly reconstructionOptions = RECONSTRUCTION_OPTIONS;

  readonly form = this.fb.group(
    {
      heatFrequency: ['', Validators.required],
      heatTools: [[] as string[]],
      hydration: ['', Validators.required],
      reconstruction: ['', Validators.required],
    },
    { validators: heatToolsValidator },
  );

  constructor() {
    const saved = this.state.draft()['careHabits'] as Record<string, unknown>;
    if (saved && Object.keys(saved).length > 0) {
      this.form.patchValue(
        {
          heatFrequency: String(saved['heatFrequency'] ?? ''),
          heatTools: Array.isArray(saved['heatTools'])
            ? (saved['heatTools'] as string[])
            : [],
          hydration: String(saved['hydration'] ?? ''),
          reconstruction: String(saved['reconstruction'] ?? ''),
        },
        { emitEvent: false },
      );
    }
    this.form.valueChanges.subscribe((values) => {
      this.state.saveSection('careHabits', { ...values });
    });
  }

  protected hasHeatTool(value: string): boolean {
    return (this.form.get('heatTools')?.value ?? []).includes(value);
  }

  protected toggleHeatTool(value: string): void {
    const current = this.form.get('heatTools')?.value ?? [];
    this.form
      .get('heatTools')
      ?.setValue(
        current.includes(value)
          ? current.filter((item) => item !== value)
          : [...current, value],
      );
    this.form.get('heatTools')?.markAsTouched();
  }

  protected showHeatTools(): boolean {
    const frequency = this.form.get('heatFrequency')?.value;
    return !!frequency && frequency !== 'never';
  }

  protected showHeatFrequencyError(): boolean {
    const field = this.form.get('heatFrequency');
    return !!field && field.touched && field.invalid;
  }

  protected showHeatToolsError(): boolean {
    return (
      this.showHeatTools() &&
      (this.form.get('heatTools')?.touched || this.form.touched) &&
      this.form.hasError('heatTools')
    );
  }

  protected showHydrationError(): boolean {
    const field = this.form.get('hydration');
    return !!field && field.touched && field.invalid;
  }

  protected showReconstructionError(): boolean {
    const field = this.form.get('reconstruction');
    return !!field && field.touched && field.invalid;
  }

  submitForNext(): boolean {
    if (this.form.valid) return true;
    this.form.markAllAsTouched();
    return false;
  }
}
