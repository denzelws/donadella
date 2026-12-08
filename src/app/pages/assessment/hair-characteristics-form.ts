import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { AssessmentState } from '../../assessment-state';

export const HAIR_TYPE_OPTIONS = [
  { value: 'liso', label: 'Liso', swatch: 'M3 12 H29' },
  { value: 'ondulado', label: 'Ondulado', swatch: 'M3 12 Q7 5 11 12 T19 12 T27 12' },
  { value: 'cacheado', label: 'Cacheado', swatch: 'M4 18 C1 12 9 9 9 14 S17 19 17 13 S25 8 25 13' },
  { value: 'crespo', label: 'Crespo', swatch: 'M4 5 L9 11 L14 5 L19 11 L24 5 L29 11' },
];

export const NATURAL_COLOR_OPTIONS = [
  { value: 'preto', label: 'Preto' },
  { value: 'castanho-escuro', label: 'Castanho escuro' },
  { value: 'castanho-claro', label: 'Castanho claro' },
  { value: 'loiro', label: 'Loiro' },
  { value: 'ruivo', label: 'Ruivo' },
  { value: 'grisalho', label: 'Grisalho ou branco' },
];

export const DENSITY_OPTIONS = [
  { value: 'pouco', label: 'Pouco volume' },
  { value: 'medio', label: 'Volume médio' },
  { value: 'muito', label: 'Muito volume' },
];

export const TEXTURE_OPTIONS = [
  { value: 'finos', label: 'Finos' },
  { value: 'medios', label: 'Médios' },
  { value: 'grossos', label: 'Grossos' },
];

@Component({
  selector: 'app-hair-characteristics-form',
  imports: [ReactiveFormsModule],
  templateUrl: './hair-characteristics-form.html',
  styleUrl: './hair-characteristics-form.css',
})
export class HairCharacteristicsForm {
  private readonly state = inject(AssessmentState);
  private readonly fb = inject(FormBuilder);

  protected readonly hairTypeOptions = HAIR_TYPE_OPTIONS;
  protected readonly naturalColorOptions = NATURAL_COLOR_OPTIONS;
  protected readonly densityOptions = DENSITY_OPTIONS;
  protected readonly textureOptions = TEXTURE_OPTIONS;

  readonly form = this.fb.group({
    hairType: ['', Validators.required],
    naturalColor: ['', Validators.required],
    density: ['', Validators.required],
    texture: ['', Validators.required],
  });

  constructor() {
    const saved = this.state.draft()['hairCharacteristics'] as Record<string, unknown>;
    if (saved && Object.keys(saved).length > 0) {
      this.form.patchValue(
        {
          hairType: String(saved['hairType'] ?? ''),
          naturalColor: String(saved['naturalColor'] ?? ''),
          density: String(saved['density'] ?? ''),
          texture: String(saved['texture'] ?? ''),
        },
        { emitEvent: false },
      );
    }
    this.form.valueChanges.subscribe((values) => {
      this.state.saveSection('hairCharacteristics', { ...values });
    });
  }

  protected showError(name: 'hairType' | 'naturalColor' | 'density' | 'texture'): boolean {
    const field = this.form.get(name);
    return !!field && field.touched && field.invalid;
  }

  submitForNext(): boolean {
    if (this.form.valid) return true;
    this.form.markAllAsTouched();
    return false;
  }
}
