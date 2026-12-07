import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-revisao',
  imports: [RouterLink],
  template: `
    <section class="cartao" aria-labelledby="titulo-revisao">
      <h2 id="titulo-revisao">Revisão das respostas</h2>
      <p>A revisão das respostas ainda será implementada.</p>
      <div class="acoes">
        <a class="botao botao-secundario" routerLink="/anamnese">Voltar ao formulário</a>
      </div>
    </section>
  `,
})
export class RevisaoPage {}
