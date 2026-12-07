import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-review',
  imports: [RouterLink],
  template: `
    <section class="card" aria-labelledby="review-title">
      <h2 id="review-title">Revisão das respostas</h2>
      <p>A revisão das respostas ainda será implementada.</p>
      <div class="actions">
        <a class="button button-secondary" routerLink="/anamnese">Voltar ao formulário</a>
      </div>
    </section>
  `,
})
export class ReviewPage {}
