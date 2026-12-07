import { TestBed } from '@angular/core/testing';
import { AnamneseState } from './anamnese-state';
import { SECOES } from './anamnese.model';

describe('AnamneseState', () => {
  let estado: AnamneseState;

  beforeEach(() => {
    estado = TestBed.inject(AnamneseState);
  });

  it('segue a ordem de seções de docs/03', () => {
    expect(SECOES.map((s) => s.id)).toEqual([
      'identificacao',
      'historico',
      'saude',
      'habitos',
      'problemas',
      'caracteristicas',
    ]);
  });

  it('começa na primeira seção', () => {
    expect(estado.indiceAtual()).toBe(0);
    expect(estado.ehPrimeira()).toBe(true);
    expect(estado.ehUltima()).toBe(false);
  });

  it('não ultrapassa os limites ao avançar ou voltar', () => {
    estado.voltar();
    expect(estado.indiceAtual()).toBe(0);

    for (let i = 0; i < SECOES.length + 2; i++) estado.avancar();
    expect(estado.indiceAtual()).toBe(SECOES.length - 1);
    expect(estado.ehUltima()).toBe(true);
  });

  it('preserva as respostas ao navegar entre seções', () => {
    estado.salvarSecao('identificacao', { nome: 'Cliente Fictícia' });
    estado.avancar();
    estado.avancar();
    estado.voltar();
    estado.voltar();
    expect(estado.rascunho().identificacao).toEqual({ nome: 'Cliente Fictícia' });
  });

  it('vai direto para uma seção pelo id', () => {
    estado.irPara('saude');
    expect(estado.secaoAtual().id).toBe('saude');
  });

  it('reinicia índice e respostas', () => {
    estado.salvarSecao('historico', { exemplo: 'valor fictício' });
    estado.avancar();
    estado.reiniciar();
    expect(estado.indiceAtual()).toBe(0);
    expect(estado.rascunho().historico).toEqual({});
  });
});
