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
  A aprovação explícita da etapa concluída equivale ao aceite da entrega
  e à autorização para iniciar imediatamente a próxima etapa prevista,
  sem segunda confirmação.

## Testes e validações por etapa
- Build + verificação manual mobile 360px por etapa.
- Critérios de docs/06-criterios-aceite.md como checklist obrigatório.
- CA-TM03: nenhuma regra automatizada sobre teste (verificação funcional).

## Controle de escopo
- Necessidade não prevista = proposta de alteração, sem implementação automática.
- Documentar hipótese em 08, nunca converter em requisito sem aprovação.

## Relatório de encerramento de etapa (modelo obrigatório)

Todo encerramento de etapa (P0–P8) segue este modelo, nesta ordem.
Protocolo de execução e governança — não altera docs/01–08.

1. Feito — funcionalidades implementadas; arquivos criados e alterados.
2. Critérios atendidos — checklist de docs/06, build, testes automatizados.
3. Limitações — escopo proposto, placeholders restantes, decisões adiadas.
4. Análise crítica — avaliação técnica e funcional da entrega:
   funcionalidades efetivas, aderência a requisitos e aceite, qualidade e
   organização do código, reutilização de componentes e serviços,
   validações e estados extremos, acessibilidade e responsivo, problemas,
   riscos e inconsistências, oportunidades de melhoria. Separar em:
   - Impeditivos — bloqueiam a aprovação.
   - Recomendadas — não obrigatórias; nunca auto-implementar, só propor.
   - Futuras — fora do escopo atual.
5. Commits sugeridos — mensagens em inglês, Conventional Commits
   (`feat`, `fix`, `refactor`, `test`, `style`, `docs`, `chore`): mensagem
   completa, classificação justificada, arquivos relacionados, recomendação
   de agrupamento (único ou separados). Os commits são executados pelo
   agente logo após a aprovação da etapa, exatamente como sugeridos no
   relatório — salvo veto ou ajuste expresso na mensagem de aprovação.
   Nova autorização separada só é pedida se o conteúdo dos commits mudar
   depois de apresentado.
6. QA manual — roteiro executável sem conhecimento técnico, com casos de
   ID único (`QA-Pn-nn`): cenário, pré-condições, passos, resultado
   esperado, campo para observado, status inicial `Pendente`. Cobrir
   positivo, negativo, validações, navegação, preservação de estado e
   responsividade, conforme a etapa. QA manual nunca aprovado só por
   testes automatizados.
7. Portão de aprovação — três validações explícitas e distintas:
   (a) testes automatizados do agente, (b) análise técnica e revisão,
   (c) QA manual do responsável. A etapa só é aprovada com autorização
   explícita; a próxima não inicia com pendências impeditivas ou sem
   aprovação. A aprovação dispara, nesta ordem: (a) registro da etapa
   como aprovada, (b) execução dos commits sugeridos no relatório,
   (c) início imediato da próxima etapa prevista.
   Aguardar aprovação, ajustes ou rejeição.

## Progressão entre etapas

- A aprovação de Pn equivale ao aceite de Pn e autoriza somente Pn+1
  (a próxima prevista) — nunca as demais.
- Execução continua uma etapa por vez, sem pular; a próxima só inicia
  após aprovação da anterior.
- Ao concluir cada etapa, apresentar o relatório completo e aguardar avaliação.
- Interromper e pedir autorização específica diante de: alteração de
  requisitos ou escopo congelado; decisão técnica relevante não prevista;
  nova dependência sujeita a aprovação; ação destrutiva ou mudança
  crítica; antecipação de funcionalidade futura; impedimento que exija
  decisão humana.
- O roteiro de QA integra o relatório com casos pendentes; a aprovação
  após as validações dispara commits e a próxima etapa automaticamente.
