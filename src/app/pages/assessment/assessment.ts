import { Component, inject, viewChild } from '@angular/core';
import { Router } from '@angular/router';
import { AssessmentState } from '../../assessment-state';
import { Shell } from '../../shared/shell/shell';
import { HealthForm } from './health-form';
import { HistoryForm } from './history-form';
import { IdentificationForm } from './identification-form';

@Component({
  selector: 'app-assessment',
  imports: [Shell, HealthForm, HistoryForm, IdentificationForm],
  templateUrl: './assessment.html',
  styleUrl: './assessment.css',
})
export class AssessmentPage {
  protected readonly state = inject(AssessmentState);
  private readonly router = inject(Router);
  private readonly identificationForm = viewChild(IdentificationForm);
  private readonly historyForm = viewChild(HistoryForm);
  private readonly healthForm = viewChild(HealthForm);

  protected currentSectionId(): string {
    return this.state.currentSection().id;
  }

  protected goNext(): void {
    if (this.currentSectionId() === 'identification' && !this.identificationForm()?.submitForNext()) {
      return;
    }
    if (this.currentSectionId() === 'history' && !this.historyForm()?.submitForNext()) {
      return;
    }
    if (this.currentSectionId() === 'health' && !this.healthForm()?.submitForNext()) {
      return;
    }
    if (this.state.isLast()) {
      this.router.navigateByUrl('/revisao');
    } else {
      this.state.next();
    }
  }
}
