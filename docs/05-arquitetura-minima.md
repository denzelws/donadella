# 05 — Arquitetura Mínima (proporcional ao protótipo)

- SPA Angular estática, sem backend.
- Componentes standalone por seção + um serviço de estado em memória.
- Reactive Forms. Router com 3 estados: `/anamnese`, `/revisao`, `/conclusao`.
- Modelo TypeScript mock com dados fictícios.
- CSS próprio mobile-first. Nenhuma lib UI obrigatória nesta base.
- Build estático para hospedagem em endereço fixo (provedor a definir em P8).
- Sem auth, sem token, sem banco, sem storage de fotos.

Decisões de MVP (API, DB, auth, tokens, upload) explicitamente adiadas.
