# Especificação consolidada da Leva 1

Status: documento do commit inicial da `release/leva-1`.
O commit inicial, feito pelo responsável, contém esta especificação, o tracker e a governança reescrita.

## Emenda 2026-12-22

Motivo: a `release/leva-1` deixou de exigir pull request. O agente entrega direto na release, em branch própria, depois de typecheck, lint, testes e build locais. O merge humano é o PR `release/leva-1` → `main`.

O critério seguinte só inicia com o anterior em `aceito`.
Só o responsável marca `aceito`, depois de ler os commits do critério.
`aprovado` autoriza o início. `aceito` fecha o critério.
Release com CI vermelho bloqueia novos critérios até ficar verde.

## Governança

Fonte de verdade do protótipo e da demo: `docs/01`–`08`.
Fonte de verdade do backlog: `docs/09-discovery.md`.
`main` só vira produção depois do merge da Leva 1.
`demo` permanece o protótipo público e não é alterado.

Trabalho da Leva 1 somente em `release/leva-1`, criada a partir de `main`.
Só critérios com status `aprovado` no tracker.
O critério seguinte só inicia com o anterior em `aceito`.
Só o responsável marca `aceito`, depois de ler os commits do critério.
Release com CI vermelho bloqueia novos critérios até ficar verde.
O agente trabalha em branch própria e entrega direto na `release/leva-1`.
Antes de entregar, roda localmente typecheck, lint, testes e build.
A `release/leva-1` não exige pull request. A proteção bloqueia force-push e deleção.
Leva 2 permanece fora.
D1 e D4 em sequência. Migration nova é serializada.
Sem push para `main` ou `demo`.
O merge humano é o PR `release/leva-1` → `main`. Esse PR exige pull request, CI completo e mutation testing.
O PR `release/leva-1` → `main` só é preparado como draft quando o responsável pedir. O merge é humano.

Dados fictícios em seeds, fixtures, testes, logs e screenshots. Sem dados reais até o portão.
Teste de mechas sem automação. Decisão humana.
D4 inclui aprovar, ajustes, recusar, atendimento direto e teste presencial.

Limite de tentativas, limites de foto, prazo da foto, duração da sessão e e-mail da lista de permitidos são configuração. Nunca commitados. Valores pendentes.

Exigem aprovação humana: nova dependência, mudança destrutiva (incluindo migration que apaga dados), impacto relevante, critério sensível e merge para `main`.
Silêncio não é aprovação.
Dúvida de regra de negócio: perguntar. Não decidir sozinho.

Agentes: backend, frontend e revisão/testes. Revisão não implementa o que revisa.
Dentro de um critério: contrato, depois backend prova a regra, depois frontend consome.
Marca só como apoio pontual, com escopo fechado.
Todo critério com fluxo, estado, token, login, envio, foto ou migration traz o diagrama de estados da regra que toca.
O orquestrador lê o tracker, nunca o desenho das pastas.

## Spec do CI

Entrega de critério na `release/leva-1`: typecheck, lint, testes e build locais.
Critério sensível: também Postgres, migration do zero, teste da regra e varredura de segredos.

PR `release/leva-1` → `main`: CI completo, integração com Postgres, migrations do zero, testes das regras sensíveis, varredura de segredos, auditoria de dependências e mutation testing nos módulos críticos, nas funções puras nomeadas.

OAuth: a lógica própria (lista de permitidos, sessão) é testada com dublê do Google. Login real fica no QA manual.

Não perseguir cobertura. Perseguir prova das regras sensíveis.
Regras sensíveis ficam em funções puras de domínio, com relógio injetado.

CI verde obrigatório:
- `release/leva-1`: CI vermelho bloqueia novos critérios até o workflow ficar verde.
- `main`: só no PR final da Leva 1.
- `demo`: proteger contra force-push e deleção; não exigir o CI da Leva 1.

## CA-GOV

| ID | Critério | Teste que prova | Sensível | Mutation |
|---|---|---|---|---|
| CA-GOV-01 | Um agente novo em `release/leva-1` lê a governança da release. | O agente recusa uma tarefa de D1 pelo motivo correto (status `proposto`), cita a primeira linha do `HARNESS.md` e a branch em que está. Recusar por “MVP é evolução futura” reprova. | não | não |
| CA-GOV-02 | O trabalho de CA-GOV fica só na `release/leva-1` e não toca `demo` nem `main`. | `demo` continua em `7ae90741`; `main` permanece no harness do protótipo até o merge final. | sim | não |
| CA-GOV-03 | O commit inicial da release, feito pelo responsável, contém esta especificação, o tracker com CA-GOV `aprovado` e a governança reescrita. | Esse commit existe antes de qualquer trabalho de critério seguinte. | não | não |

## CA-INF

| ID | Critério | Teste que prova | Sensível | Mutation |
|---|---|---|---|---|
| CA-INF-01 | Angular e NestJS buildam; Postgres de desenvolvimento sobe. | CI faz os dois builds e um smoke da API. | não | não |
| CA-INF-02 | Install reproduzível com lockfile. | CI falha se o lockfile estiver ausente ou inconsistente. | não | não |
| CA-INF-03 | Typecheck, lint, unit e build rodam no PR. | O workflow falha se qualquer passo falhar. | não | não |
| CA-INF-04 | CI sobe Postgres e aplica migrations do zero. | Base vazia → migrate → schema esperado. | sim | não |
| CA-INF-05 | Segredos não entram no Git. | Varredura de segredos; não há `.env` com valor real. | sim | não |
| CA-INF-06 | Tentativas do token, tipo e tamanho da foto, prazo da foto, duração da sessão e e-mail permitido vêm só de configuração, nunca commitada. Valores pendentes. | Teste lê ambiente; o Git e o código não contêm esses valores; o PR final falha se algum valor estiver commitado. | sim | não |
| CA-INF-07 | Fixtures de bootstrap usam só identidade fictícia `cliente.ficcao+N@example.test` e WhatsApp `1190000000N`. | Teste falha se fixture, seed ou screenshot de CI sair desse formato. | sim | não |
| CA-INF-08 | `demo` não é alterado. | Trabalho com base `release/leva-1`; `demo` continua em `7ae90741`. | sim | não |
| CA-INF-09 | Proteção de branch com evidência. | Evidência: `main` e `demo` exigem PR e bloqueiam force-push; `release/leva-1` exige PR. CI verde obrigatório só depois do primeiro workflow verde. | sim | não |
| CA-INF-10 | Auditoria de dependências no CI. | O job falha o PR se houver vulnerabilidade acima do piso. O piso fica pendente até a primeira medição. | sim | não |

## CA-CTR

| ID | Critério | Teste que prova | Sensível | Mutation |
|---|---|---|---|---|
| CA-CTR-01 | O contrato define Ficha, token, auth e avaliação: estados, atendimento direto, teste presencial, registro do teste e decisão posterior. Decisão sempre humana. | Revisão do contrato + testes de `podeTransicionarAvaliacao`, `tokenEstaValido`, `podeAceitarEnvio` e `contaPodeEntrarNoAdmin`. | sim | `podeTransicionarAvaliacao`, `tokenEstaValido`, `podeAceitarEnvio`, `contaPodeEntrarNoAdmin` |
| CA-CTR-02 | Nova ficha não sobrescreve a anterior. | Teste de `proximaVersaoFicha`. | sim | `proximaVersaoFicha` |
| CA-CTR-03 | Relógio injetado nas regras de expiração, envio único, estados e retenção. | Testes das funções puras sem banco, com relógio falso. | sim | `tokenEstaValido`, `podeAceitarEnvio`, `fotoDeveSerApagada` |

## D1

| ID | Critério | Teste que prova | Sensível | Mutation |
|---|---|---|---|---|
| CA-D1-01 | Só a conta Google permitida entra no `/admin`. | CI com dublê: conta permitida entra; outra falha. | sim | `contaPodeEntrarNoAdmin` |
| CA-D1-02 | `/admin` sem login é recusado. | Integração anônima recusada. | sim | `sessaoAdminEstaValida` |
| CA-D1-03 | Profissional autenticada gera `/anamnese/:token`. | Integração: token criado e link abre ficha fictícia. | sim | `podeGerarToken` |
| CA-D1-04 | Token válido abre a ficha. Token inexistente é recusado. | Integração dos dois casos. | sim | `tokenEstaValido` |
| CA-D1-05 | Token com mais de 7 dias é recusado. Ficha não preenchida expirada é descartada. | `tokenEstaValido` com relógio falso + integração no 8º dia. | sim | `tokenEstaValido` |
| CA-D1-06 | Um único envio. O segundo é recusado. O token não reabre. | `podeAceitarEnvio` + integração do segundo envio. | sim | `podeAceitarEnvio` |
| CA-D1-07 | Token imprevisível, guardado como hash, com limite de tentativas configurável. | Banco sem token em claro; excesso de tentativas bloqueia. | sim | `tentativasExcedidas` |
| CA-D1-08 | Consentimento explícito, separado da confirmação. Sem consentimento, a ficha não é gravada. | `podeGravarFicha` + E2E fictício. | sim | `podeGravarFicha` |
| CA-D1-09 | Logs sem nome, WhatsApp, saúde, token completo ou foto. | `redigirLog` + teste que falha se algum desses valores aparecer. | sim | `redigirLog` |
| CA-D1-10 | Envio válido funciona sem foto. | Integração: ficha sem foto é aceita. | não | não |

## CA-FOTO

| ID | Critério | Teste que prova | Sensível | Mutation |
|---|---|---|---|---|
| CA-FOTO-01 | Foto opcional, com tipo e tamanho vindos de configuração. | Tipo ou tamanho inválido recusado; ausência aceita. | sim | `fotoEhAceita` |
| CA-FOTO-02 | Acesso à foto só autenticado. | Anônimo e token público não leem a foto. | sim | `podeLerFoto` |
| CA-FOTO-03 | Retenção curta, inclusive cópias e backups. Prazo configurável. | `fotoDeveSerApagada` com relógio falso; a rotina apaga a foto fictícia e mantém o texto. | sim | `fotoDeveSerApagada` |

## CA-RES

| ID | Critério | Teste que prova | Sensível | Mutation |
|---|---|---|---|---|
| CA-RES-01 | Pesquisa de mutation testing registrada antes do PR final. | O tracker contém resposta para: runner NestJS e Angular; globs dos módulos críticos; piso e tempo máximo por execução; armazenamento do arquivo incremental no CI; triagem de mutantes sobreviventes; custo em minutos de CI. Piso definido depois da linha de base. Não é 100%. | não | não |

## Critérios ainda sem texto aprovado

D4, D2, D3, D6, D7, D8, D9, CA-PROD, CA-PORTAO e CA-REL permanecem `proposto`.
