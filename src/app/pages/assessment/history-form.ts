import { Component, inject } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { AssessmentState } from '../../assessment-state';

export const HISTORY_PROCEDURES = [
  { value: 'coloracao', label: 'Coloração' },
  { value: 'mechas', label: 'Mechas, luzes ou descoloração' },
  { value: 'alisamento', label: 'Alisamento ou progressiva' },
  { value: 'botox', label: 'Botox capilar' },
  { value: 'permanente', label: 'Permanente' },
  { value: 'hena', label: 'Hena' },
];

export const LAST_CHEMICAL_OPTIONS = [
  { value: 'never', label: 'Nunca fiz' },
  { value: 'under3', label: 'Menos de 3 meses' },
  { value: 'from3to6', label: 'De 3 a 6 meses' },
  { value: 'over6', label: 'Mais de 6 meses' },
  { value: 'unknown', label: 'Não lembro' },
];

function proceduresValidator(control: AbstractControl): ValidationErrors | null {
  const last = control.get('lastChemical')?.value as string;
  if (!last || last === 'never') return null;
  const procedures = control.get('procedures')?.value as string[];
  return procedures?.length > 0 ? null : { procedures: true };
}

@Component({
  selector: 'app-history-form',
  imports: [ReactiveFormsModule],
  templateUrl: './history-form.html',
  styleUrl: './history-form.css',
})
export class HistoryForm {
  private readonly state = inject(AssessmentState);
  private readonly fb = inject(FormBuilder);

  protected readonly procedureOptions = HISTORY_PROCEDURES;
  protected readonly lastChemicalOptions = LAST_CHEMICAL_OPTIONS;

  readonly form = this.fb.group(
    {
      lastChemical: ['', Validators.required],
      procedures: [[] as string[]],
      details: ['', Validators.maxLength(500)],
    },
    { validators: proceduresValidator },
  );

  constructor() {
    const saved = this.state.draft()['history'] as Record<string, unknown>;
    if (saved && Object.keys(saved).length > 0) {
      this.form.patchValue(
        {
          lastChemical: String(saved['lastChemical'] ?? ''),
          procedures: Array.isArray(saved['procedures'])
            ? (saved['procedures'] as string[])
            : [],
          details: String(saved['details'] ?? ''),
        },
        { emitEvent: false },
      );
    }
    this.form.valueChanges.subscribe((values) => {
      this.state.saveSection('history', { ...values });
    });
  }

  protected hasProcedure(value: string): boolean {
    return (this.form.get('procedures')?.value ?? []).includes(value);
  }

  protected toggleProcedure(value: string): void {
    const current = this.form.get('procedures')?.value ?? [];
    this.form
      .get('procedures')
      ?.setValue(
        current.includes(value)
          ? current.filter((item) => item !== value)
          : [...current, value],
      );
    this.form.get('procedures')?.markAsTouched();
  }

  protected showProcedures(): boolean {
    const last = this.form.get('lastChemical')?.value;
    return !!last && last !== 'never';
  }

  protected showLastChemicalError(): boolean {
    const field = this.form.get('lastChemical');
    return !!field && field.touched && field.invalid;
  }

  protected showProceduresError(): boolean {
    return (
      this.showProcedures() &&
      (this.form.get('procedures')?.touched || this.form.touched) &&
      this.form.hasError('procedures')
    );
  }

  protected showDetailsError(): boolean {
    const field = this.form.get('details');
    return !!field && field.touched && field.invalid;
  }

  submitForNext(): boolean {
    if (this.form.valid) return true;
    this.form.markAllAsTouched();
    return false;
  }
}
