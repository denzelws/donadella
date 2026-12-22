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
- O critério seguinte só inicia com o anterior em `aceito`. Só o responsável marca `aceito`, depois de ler os commits do critério.
- Release com CI vermelho bloqueia novos critérios até ficar verde.
- Entrega direta na `release/leva-1`. O merge humano é o PR da release para a `main`.
- Nova dependência, mudança destrutiva (incluindo migration que apaga dados) e impacto relevante exigem aprovação humana.
- Dados fictícios em seeds, fixtures, testes, logs e screenshots.
- Configuração sensível nunca é commitada.
- Teste de mechas: sem automação; decisão humana.
- Agentes: backend, frontend e revisão/testes. Revisão não implementa o que revisa.
- Subagentes do projeto: `.cursor/agents/orquestrador.md`, `backend.md`, `frontend.md`, `system-design-telas.md` e `revisao.md`.
- O orquestrador lê o tracker, nunca o desenho das pastas.
- Papéis high-level: backend com engenharia, frontend com início de design system e UI, system design de telas. Regras finas entram uma de cada vez, começando pelo backend quando o responsável der o sinal.
- Na escrita das regras dos agentes: ponto de melhora já analisado entra no MD na hora. Não peça segunda aprovação para isso.
- Os portões do harness continuam: critério `aprovado` no tracker, critério anterior em `aceito`, CI verde na release, nova dependência, mudança destrutiva, impacto relevante e critério sensível. Silêncio não aprova esses portões.
- O orquestrador recebe as entregas, confere a `release/leva-1` e não faz merge para `main`.
- Silêncio não é aprovação.
