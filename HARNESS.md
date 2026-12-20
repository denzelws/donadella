# Harness — Leva 1 do MVP

Fonte de verdade do protótipo e da demo: `docs/01`–`08`.
Fonte de verdade do backlog: `docs/09-discovery.md`.
Especificação da Leva 1: `docs/leva-1/especificacao.md`.
Tracker da Leva 1: `docs/leva-1/tracker.md`.
`main` só vira produção depois do merge da Leva 1.
O branch `demo` permanece o protótipo público e não é alterado.

## Comportamento do agente
- Trabalho da Leva 1 somente em `release/leva-1`, criada a partir de `main`.
- Só critérios com status `aprovado` no tracker.
- A aprovação humana entre critérios é o merge do PR na `release/leva-1`.
- Leva 2 permanece fora.
- D1 e D4 em sequência. Migration nova é serializada.
- PR de critério só para `release/leva-1`. Sem PR e sem push para `main` ou `demo`.
- O PR `release/leva-1` → `main` só é preparado como draft quando o responsável pedir. Merge é humano.
- Usar apenas dados fictícios em exemplos e testes. Sem dados reais de saúde.
- Sem lógica automática sobre teste de mechas. Decisão é humana.
- Limite de tentativas, limites de foto, prazo da foto, duração da sessão e e-mail da lista de permitidos são configuração. Nunca commitados. Valores pendentes.

## Limites de autonomia
- Autonomia total dentro do critério aprovado para arquivos e detalhes rotineiros.
- Exigir aprovação humana para: nova dependência, mudança destrutiva (incluindo migration que apaga dados), impacto relevante, critério sensível e merge para `main`.
- Silêncio nunca é aprovação. Sem merge do PR, o critério seguinte não inicia.
- Dúvida de regra de negócio: perguntar. Não decidir sozinho.

## Testes e validações
- Cada critério tem teste que o prova.
- PR de critério: install reproduzível, typecheck, lint, unit e build.
- Critério sensível: também Postgres, migration do zero, teste da regra e varredura de segredos.
- Mutation testing é requisito nos módulos críticos do PR final para `main`.
- Critérios de `docs/06` valem só para a demo do protótipo.
- CA-TM03: nenhuma regra automatizada sobre teste.

## Relatório por critério
1. Feito — o que o critério entregou.
2. Teste que prova — evidência automatizada.
3. Diagrama de estados da regra tocada.
4. Limitações e pendências.
5. QA manual, quando o critério pedir tela ou login real.
6. Portão humano — o merge do PR na `release/leva-1`.
