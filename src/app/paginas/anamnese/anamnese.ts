import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AnamneseState } from '../../anamnese-state';

@Component({
  selector: 'app-anamnese',
  templateUrl: './anamnese.html',
  styleUrl: './anamnese.css',
})
export class AnamnesePage {
  protected readonly estado = inject(AnamneseState);
  private readonly router = inject(Router);

  protected proxima(): void {
    if (this.estado.ehUltima()) {
      this.router.navigateByUrl('/revisao');
    } else {
      this.estado.avancar();
    }
  }
}
