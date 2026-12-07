import { Injectable, computed, signal } from '@angular/core';
import { RascunhoAnamnese, RespostasSecao, SECOES, SecaoId, criarRascunhoVazio } from './anamnese.model';

/** Estado somente em memória: recarregar a página descarta o rascunho. */
@Injectable({ providedIn: 'root' })
export class AnamneseState {
  readonly secoes = SECOES;

  private readonly indice = signal(0);
  private readonly respostas = signal<RascunhoAnamnese>(criarRascunhoVazio());

  readonly indiceAtual = this.indice.asReadonly();
  readonly rascunho = this.respostas.asReadonly();
  readonly secaoAtual = computed(() => this.secoes[this.indice()]);
  readonly ehPrimeira = computed(() => this.indice() === 0);
  readonly ehUltima = computed(() => this.indice() === this.secoes.length - 1);

  avancar(): void {
    if (!this.ehUltima()) {
      this.indice.update((i) => i + 1);
    }
  }

  voltar(): void {
    if (!this.ehPrimeira()) {
      this.indice.update((i) => i - 1);
    }
  }

  irPara(id: SecaoId): void {
    const i = this.secoes.findIndex((s) => s.id === id);
    if (i >= 0) {
      this.indice.set(i);
    }
  }

  salvarSecao(id: SecaoId, valores: RespostasSecao): void {
    this.respostas.update((r) => ({ ...r, [id]: { ...valores } }));
  }

  reiniciar(): void {
    this.indice.set(0);
    this.respostas.set(criarRascunhoVazio());
  }
}
