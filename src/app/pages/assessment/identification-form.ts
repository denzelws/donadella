import { Component, inject } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { AssessmentState } from '../../assessment-state';

const WHATSAPP_DIGITS = [10, 11];

function whatsappValidator(control: AbstractControl): ValidationErrors | null {
  const digits = String(control.value ?? '').replace(/\D/g, '');
  if (!digits) return { required: true };
  return WHATSAPP_DIGITS.includes(digits.length) ? null : { whatsapp: true };
}

@Component({
  selector: 'app-identification-form',
  imports: [ReactiveFormsModule],
  templateUrl: './identification-form.html',
  styleUrl: './identification-form.css',
})
export class IdentificationForm {
  private readonly state = inject(AssessmentState);
  private readonly fb = inject(FormBuilder);

  readonly form = this.fb.group({
    fullName: ['', [Validators.required, Validators.minLength(2)]],
    whatsapp: ['', [whatsappValidator]],
    email: ['', [Validators.email]],
  });

  constructor() {
    const saved = this.state.draft()['identification'] as Record<string, unknown>;
    if (saved && Object.keys(saved).length > 0) {
      this.form.patchValue(
        {
          fullName: String(saved['fullName'] ?? ''),
          whatsapp: String(saved['whatsapp'] ?? ''),
          email: String(saved['email'] ?? ''),
        },
        { emitEvent: false },
      );
    }
    this.form.valueChanges.subscribe((values) => {
      this.state.saveSection('identification', { ...values });
    });
  }

  protected showError(name: 'fullName' | 'whatsapp' | 'email'): boolean {
    const field = this.form.get(name);
    return !!field && field.touched && field.invalid;
  }

  protected whatsappEmpty(): boolean {
    return this.form.get('whatsapp')?.hasError('required') ?? false;
  }

  submitForNext(): boolean {
    if (this.form.valid) return true;
    this.form.markAllAsTouched();
    return false;
  }
}
