import { Component, computed, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AssessmentState } from '../../assessment-state';
import { SectionId } from '../../assessment.model';
import { Shell } from '../../shared/shell/shell';
import {
  HISTORY_PROCEDURES,
  LAST_CHEMICAL_OPTIONS,
} from '../assessment/history-form';
import {
  ALLERGY_OPTIONS,
  ALLERGY_TYPES,
  SCALP_OPTIONS,
} from '../assessment/health-form';
import {
  HYDRATION_OPTIONS,
  HEAT_FREQUENCY_OPTIONS,
  HEAT_TOOL_OPTIONS,
  RECONSTRUCTION_OPTIONS,
} from '../assessment/care-habits-form';
import {
  DESIRED_PROCEDURE_OPTIONS,
  HAIR_CONCERN_OPTIONS,
} from '../assessment/hair-concerns-form';
import {
  DENSITY_OPTIONS as CHARACTER_DENSITY_OPTIONS,
  HAIR_TYPE_OPTIONS,
  NATURAL_COLOR_OPTIONS,
  TEXTURE_OPTIONS,
} from '../assessment/hair-characteristics-form';

interface Option {
  value: string;
  label: string;
}

interface AnswerLine {
  label: string;
  value: string;
}

interface ReviewSection {
  id: SectionId;
  title: string;
  lines: AnswerLine[];
}

function labelOf(options: readonly Option[], value: string): string {
  return options.find((option) => option.value === value)?.label ?? value;
}

function labelsOf(options: readonly Option[], values: string[]): string {
  return values.map((value) => labelOf(options, value)).join(', ');
}

@Component({
  selector: 'app-review',
  imports: [RouterLink, Shell],
  templateUrl: './review.html',
  styleUrl: './review.css',
})
export class ReviewPage {
  protected readonly state = inject(AssessmentState);
  private readonly router = inject(Router);

  protected readonly privacyAccepted = signal(false);
  protected readonly confirmationAccepted = signal(false);

  protected readonly canConfirm = computed(
    () => this.privacyAccepted() && this.confirmationAccepted(),
  );

  protected readonly sections = computed<ReviewSection[]>(() => [
    {
      id: 'identification',
      title: 'Identificação e contato',
      lines: [
        { label: 'Nome completo', value: this.text('identification', 'fullName') },
        { label: 'Celular / WhatsApp', value: this.text('identification', 'whatsapp') },
        { label: 'E-mail', value: this.text('identification', 'email') || 'Não informado' },
      ],
    },
    {
      id: 'history',
      title: 'Histórico capilar e químicas',
      lines: [
        {
          label: 'Última química',
          value: labelOf(LAST_CHEMICAL_OPTIONS, this.text('history', 'lastChemical')),
        },
        {
          label: 'Procedimentos',
          value: labelsOf(HISTORY_PROCEDURES, this.list('history', 'procedures')) || '—',
        },
        { label: 'Detalhes', value: this.text('history', 'details') || '—' },
      ],
    },
    {
      id: 'health',
      title: 'Saúde, couro cabeludo e alergias',
      lines: [
        {
          label: 'Alergia a produto',
          value: labelOf(ALLERGY_OPTIONS, this.text('health', 'hasAllergies')) || '—',
        },
        {
          label: 'Produtos',
          value: labelsOf(ALLERGY_TYPES, this.list('health', 'allergyTypes')) || '—',
        },
        {
          label: 'Sensibilização',
          value: labelOf(SCALP_OPTIONS, this.text('health', 'scalpSensitivity')),
        },
        { label: 'Nota de saúde', value: this.text('health', 'healthNote') || '—' },
      ],
    },
    {
      id: 'careHabits',
      title: 'Hábitos: calor, hidratação e reconstrução',
      lines: [
        {
          label: 'Calor',
          value: labelOf(HEAT_FREQUENCY_OPTIONS, this.text('careHabits', 'heatFrequency')),
        },
        {
          label: 'Ferramentas',
          value: labelsOf(HEAT_TOOL_OPTIONS, this.list('careHabits', 'heatTools')) || '—',
        },
        {
          label: 'Hidratação',
          value: labelOf(HYDRATION_OPTIONS, this.text('careHabits', 'hydration')),
        },
        {
          label: 'Reconstrução',
          value: labelOf(RECONSTRUCTION_OPTIONS, this.text('careHabits', 'reconstruction')),
        },
      ],
    },
    {
      id: 'hairConcerns',
      title: 'Problemas capilares e procedimento desejado',
      lines: [
        {
          label: 'Percebido',
          value: labelsOf(HAIR_CONCERN_OPTIONS, this.list('hairConcerns', 'concerns')) || 'Nada marcado',
        },
        {
          label: 'Desejado',
          value: labelOf(DESIRED_PROCEDURE_OPTIONS, this.text('hairConcerns', 'desiredProcedure')),
        },
      ],
    },
    {
      id: 'hairCharacteristics',
      title: 'Tipo e características do cabelo',
      lines: [
        {
          label: 'Tipo',
          value: labelOf(HAIR_TYPE_OPTIONS, this.text('hairCharacteristics', 'hairType')),
        },
        {
          label: 'Cor natural',
          value: labelOf(NATURAL_COLOR_OPTIONS, this.text('hairCharacteristics', 'naturalColor')),
        },
        {
          label: 'Volume',
          value: labelOf(CHARACTER_DENSITY_OPTIONS, this.text('hairCharacteristics', 'density')),
        },
        {
          label: 'Fios',
          value: labelOf(TEXTURE_OPTIONS, this.text('hairCharacteristics', 'texture')),
        },
      ],
    },
  ]);

  private text(section: SectionId, field: string): string {
    return String(this.state.draft()[section]?.[field] ?? '');
  }

  private list(section: SectionId, field: string): string[] {
    const value = this.state.draft()[section]?.[field];
    return Array.isArray(value) ? (value as string[]) : [];
  }

  protected editSection(id: SectionId): void {
    this.state.goTo(id);
    this.router.navigateByUrl('/anamnese');
  }

  protected confirm(): void {
    if (this.canConfirm()) {
      this.router.navigateByUrl('/conclusao');
    }
  }
}
