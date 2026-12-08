import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AssessmentState } from '../../assessment-state';
import { Shell } from '../../shared/shell/shell';

@Component({
  selector: 'app-completion',
  imports: [Shell],
  templateUrl: './completion.html',
  styleUrl: './completion.css',
})
export class CompletionPage {
  private readonly state = inject(AssessmentState);
  private readonly router = inject(Router);

  protected startOver(): void {
    this.state.reset();
    this.router.navigateByUrl('/anamnese');
  }
}
