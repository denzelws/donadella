import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AssessmentState } from '../../assessment-state';

@Component({
  selector: 'app-assessment',
  templateUrl: './assessment.html',
  styleUrl: './assessment.css',
})
export class AssessmentPage {
  protected readonly state = inject(AssessmentState);
  private readonly router = inject(Router);

  protected goNext(): void {
    if (this.state.isLast()) {
      this.router.navigateByUrl('/revisao');
    } else {
      this.state.next();
    }
  }
}
