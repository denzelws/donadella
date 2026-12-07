# Harness — Etapa 5 (fonte de verdade: docs/01–08 congelados)

## Comportamento do agente
- Escopo congelado no protótipo. MVP é evolução futura, não implementar.
- Implementação incremental P0–P8, uma etapa por vez, sem antecipar a próxima.
- Usar apenas dados fictícios em exemplos e testes. Sem dados reais de saúde.
- Sem lógica automática sobre teste de mechas. Decisão é humana, fora do protótipo.

## Limites de autonomia
- Autonomia total dentro da etapa aprovada para arquivos e detalhes rotineiros.
- Exigir aprovação humana para: mudança crítica/destrutiva, fora do escopo,
  impacto relevante, nova dependência, decisão de MVP antecipada.
- Silêncio nunca é aprovação. Sem aprovação explícita, não avança etapa.

## Testes e validações por etapa
- Build + verificação manual mobile 360px por etapa.
- Critérios de docs/06-criterios-aceite.md como checklist obrigatório.
- CA-TM03: nenhuma regra automatizada sobre teste (verificação funcional).

## Controle de escopo
- Necessidade não prevista = proposta de alteração, sem implementação automática.
- Documentar hipótese em 08, nunca converter em requisito sem aprovação.

## Relatório de evidências (por etapa)
Apresentar: arquivos alterados, critérios atendidos, limitações,
dependências de aprovação. Aguardar aprovação, ajustes ou rejeição.
