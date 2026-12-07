import { Injectable, computed, signal } from '@angular/core';
import {
  AssessmentDraft,
  SECTIONS,
  SectionAnswers,
  SectionId,
  createEmptyDraft,
} from './assessment.model';

/** In-memory only state: reloading the page discards the draft. */
@Injectable({ providedIn: 'root' })
export class AssessmentState {
  readonly sections = SECTIONS;

  private readonly stepIndex = signal(0);
  private readonly answers = signal<AssessmentDraft>(createEmptyDraft());

  readonly currentStep = this.stepIndex.asReadonly();
  readonly draft = this.answers.asReadonly();
  readonly currentSection = computed(() => this.sections[this.stepIndex()]);
  readonly isFirst = computed(() => this.stepIndex() === 0);
  readonly isLast = computed(() => this.stepIndex() === this.sections.length - 1);

  next(): void {
    if (!this.isLast()) {
      this.stepIndex.update((i) => i + 1);
    }
  }

  previous(): void {
    if (!this.isFirst()) {
      this.stepIndex.update((i) => i - 1);
    }
  }

  goTo(id: SectionId): void {
    const i = this.sections.findIndex((s) => s.id === id);
    if (i >= 0) {
      this.stepIndex.set(i);
    }
  }

  saveSection(id: SectionId, values: SectionAnswers): void {
    this.answers.update((draft) => ({ ...draft, [id]: { ...values } }));
  }

  reset(): void {
    this.stepIndex.set(0);
    this.answers.set(createEmptyDraft());
  }
}
