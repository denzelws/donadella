# AGENTS.md — Anamnese Capilar

Fonte de verdade do protótipo: `docs/01–08` congelados.
Fonte de verdade do backlog: `docs/09-discovery.md`.
Governança de execução: `HARNESS.md`.
Especificação da Leva 1: `docs/leva-1/especificacao.md`.
Tracker da Leva 1: `docs/leva-1/tracker.md`.

- Objetivo atual: Leva 1 do MVP em `release/leva-1`.
- `main` vira produção só depois do merge da Leva 1.
- Não alterar o branch `demo`.
- Só critérios com status `aprovado` no tracker.
- A aprovação humana entre critérios é o merge do PR.
- Nova dependência, mudança destrutiva (incluindo migration que apaga dados) e impacto relevante exigem aprovação humana.
- Dados fictícios em seeds, fixtures, testes, logs e screenshots.
- Configuração sensível nunca é commitada.
- Teste de mechas: sem automação; decisão humana.
- Agentes: backend, frontend e revisão/testes. Revisão não implementa o que revisa.
- Silêncio não é aprovação.
