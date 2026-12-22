# Harness — Leva 1 do MVP

Fonte de verdade do protótipo e da demo: `docs/01`–`08`.
Fonte de verdade do backlog: `docs/09-discovery.md`.
Especificação da Leva 1: `docs/leva-1/especificacao.md`.
Tracker da Leva 1: `docs/leva-1/tracker.md`.
`main` só vira produção depois do merge da Leva 1.
O branch `demo` permanece o protótipo público e não é alterado.

## Comportamento do agente
- Trabalho da Leva 1 somente em `release/leva-1`, criada a partir de `main`.
- O agente trabalha em branch própria e entrega direto na `release/leva-1`.
- Antes de entregar, roda localmente typecheck, lint, testes e build.
- A `release/leva-1` não exige pull request. A proteção bloqueia force-push e deleção.
- Só critérios com status `aprovado` no tracker.
- O critério seguinte só inicia com o anterior em `aceito`. Só o responsável marca `aceito`, depois de ler os commits do critério.
- Release com CI vermelho bloqueia novos critérios até ficar verde.
- Leva 2 permanece fora.
- D1 e D4 em sequência. Migration nova é serializada.
- Sem push para `main` ou `demo`.
- O merge humano é o PR `release/leva-1` → `main`. Esse PR exige pull request, CI completo e mutation testing.
- O PR `release/leva-1` → `main` só é preparado como draft quando o responsável pedir. Merge é humano.
- Usar apenas dados fictícios em exemplos e testes. Sem dados reais de saúde.
- Sem lógica automática sobre teste de mechas. Decisão é humana.
- Limite de tentativas, limites de foto, prazo da foto, duração da sessão e e-mail da lista de permitidos são configuração. Nunca commitados. Valores pendentes.

## Limites de autonomia
- Autonomia total dentro do critério aprovado para arquivos e detalhes rotineiros.
- Exigir aprovação humana para: nova dependência, mudança destrutiva (incluindo migration que apaga dados), impacto relevante, critério sensível e merge para `main`.
- Silêncio nunca é aprovação. O critério seguinte só inicia com o anterior em `aceito`. Só o responsável marca `aceito`, depois de ler os commits do critério. Release com CI vermelho bloqueia novos critérios até ficar verde. O merge humano fica no PR `release/leva-1` → `main`.
- Dúvida de regra de negócio: perguntar. Não decidir sozinho.

## Testes e validações
- Cada critério tem teste que o prova.
- Antes de entregar na `release/leva-1`: typecheck, lint, testes e build locais.
- Critério sensível: também Postgres, migration do zero, teste da regra e varredura de segredos.
- No PR `release/leva-1` → `main`: CI completo e mutation testing nos módulos críticos.
- Critérios de `docs/06` valem só para a demo do protótipo.
- CA-TM03: nenhuma regra automatizada sobre teste.

## Relatório por critério
1. Feito — o que o critério entregou.
2. Teste que prova — evidência automatizada.
3. Diagrama de estados da regra tocada.
4. Limitações e pendências.
5. QA manual, quando o critério pedir tela ou login real.
6. Portão humano — o merge do PR `release/leva-1` → `main`.
