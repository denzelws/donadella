# Tracker da Leva 1

Um critério por linha. Só status `aprovado` autoriza início.
Emenda 2026-12-22: a entrega é direta na `release/leva-1`, em branch própria, sem pull request.
Motivo: a proteção da release passou a bloquear só force-push e deleção. O merge humano é o PR `release/leva-1` → `main`.
O critério seguinte só inicia com o anterior em `aceito`. Só o responsável marca `aceito`, depois de ler os commits do critério.
Release com CI vermelho bloqueia novos critérios até ficar verde.

Exceção 2026-12-22: CA-INF-09 não bloqueia o CA-CTR. A evidência de proteção de branch é exigida antes do CA-REL.

| ID | Critério | Contrato | Teste que prova | Sensível | Mutation | Dono | Status |
|---|---|---|---|---|---|---|---|
| CA-GOV-01 | Agente novo lê a governança da release. | Governança da Leva 1. | Recusa D1 por status `proposto`, cita a primeira linha do `HARNESS.md` e a branch. Recusa por “MVP é evolução futura” reprova. | não | não | revisao | aceito |
| CA-GOV-02 | Trabalho de CA-GOV só na release. | Branches. | `demo` intacto; `main` ainda com harness do protótipo. | sim | não | revisao | aceito |
| CA-GOV-03 | Commit inicial do responsável. | Especificação + tracker + governança. | Commit contém os três; CA-GOV já `aprovado`. | não | não | humano | aceito |
| CA-INF-01 | Angular, NestJS e Postgres de desenvolvimento. | Infraestrutura inicial. | Builds + smoke da API. | não | não | backend | aceito |
| CA-INF-02 | Install reproduzível. | Lockfile. | CI falha sem lockfile consistente. | não | não | backend | aceito |
| CA-INF-03 | Typecheck, lint, unit e build. | CI do PR. | Workflow falha se um passo falhar. | não | não | revisao | aceito |
| CA-INF-04 | Postgres e migrations do zero. | Schema. | Base vazia → migrate. | sim | não | backend | aceito |
| CA-INF-05 | Segredos fora do Git. | Configuração. | Varredura de segredos. | sim | não | revisao | aceito |
| CA-INF-06 | Configuração pendente nunca commitada. | Ambiente. | Git sem os valores; app lê ambiente. | sim | não | backend | aceito |
| CA-INF-07 | Fixtures fictícias no formato definido. | Dados de teste. | Falha fora de `example.test` e `1190000000N`. | sim | não | revisao | aceito |
| CA-INF-08 | `demo` intacto. | Branches. | `demo` em `7ae90741`. | sim | não | revisao | aceito |
| CA-INF-09 | Release sem PR; main com PR, CI completo e mutation testing. | GitHub. | `release/leva-1` bloqueia force-push e deleção, sem pull request obrigatório. `main` exige pull request, CI completo e mutation testing. Histórico da regra anterior, 2026-12-21 18:18 -03: `docs/leva-1/evidencias/CA-INF-09-1.png`, `docs/leva-1/evidencias/CA-INF-09-2.png`. | sim | não | humano | proposto |
| CA-INF-10 | Auditoria de dependências. | CI. | Job falha acima do piso pendente. | sim | não | revisao | aceito |
| CA-INF-12 | Lint do job web. | CI da release. | O job `web` falha se o lint do Angular falhar. Precisa estar `aceito` antes do primeiro critério com dono `frontend`. Não bloqueia o CA-CTR. | não | não | frontend | proposto |
| CA-CTR-01 | Contrato de Ficha, token, auth e avaliação. | Contrato completo, com os dois caminhos de D4. | Testes das quatro funções nomeadas. | sim | `podeTransicionarAvaliacao`, `tokenEstaValido`, `podeAceitarEnvio`, `contaPodeEntrarNoAdmin` | backend | aprovado |
| CA-CTR-02 | Nova ficha não sobrescreve. | Versionamento da Ficha. | `proximaVersaoFicha`. | sim | `proximaVersaoFicha` | backend | aprovado |
| CA-CTR-03 | Relógio injetado. | Funções puras. | Testes sem banco. | sim | `tokenEstaValido`, `podeAceitarEnvio`, `fotoDeveSerApagada` | backend | aprovado |
| CA-D1-01 | Só conta Google permitida no `/admin`. | Auth. | Dublê do Google. | sim | `contaPodeEntrarNoAdmin` | backend | proposto |
| CA-D1-02 | `/admin` sem login recusado. | Auth. | Integração anônima. | sim | `sessaoAdminEstaValida` | backend | proposto |
| CA-D1-03 | Geração de `/anamnese/:token`. | Token. | Integração do link. | sim | `podeGerarToken` | backend | proposto |
| CA-D1-04 | Token válido abre; inexistente recusa. | Token. | Integração dos dois casos. | sim | `tokenEstaValido` | backend | proposto |
| CA-D1-05 | Token de 7 dias; expirado recusado. | Token. | Relógio falso + 8º dia. | sim | `tokenEstaValido` | backend | proposto |
| CA-D1-06 | Um único envio. | Token. | Segundo envio recusado. | sim | `podeAceitarEnvio` | backend | proposto |
| CA-D1-07 | Token com hash e limite de tentativas. | Token. | Sem token em claro; excesso bloqueia. | sim | `tentativasExcedidas` | backend | proposto |
| CA-D1-08 | Consentimento separado da confirmação. | LGPD de envio. | `podeGravarFicha`. | sim | `podeGravarFicha` | backend | proposto |
| CA-D1-09 | Logs sem dado pessoal. | Logs. | `redigirLog`. | sim | `redigirLog` | backend | proposto |
| CA-D1-10 | Envio sem foto funciona. | Ficha. | Integração sem foto. | não | não | frontend | proposto |
| CA-FOTO-01 | Foto opcional com tipo e tamanho configuráveis. | Foto. | `fotoEhAceita`. | sim | `fotoEhAceita` | backend | proposto |
| CA-FOTO-02 | Foto só com acesso autenticado. | Foto. | `podeLerFoto`. | sim | `podeLerFoto` | backend | proposto |
| CA-FOTO-03 | Retenção curta, inclusive cópias e backups. | Foto. | `fotoDeveSerApagada`. | sim | `fotoDeveSerApagada` | backend | proposto |
| CA-RES-01 | Pesquisa de mutation testing. | CI final. | Seis perguntas respondidas. | não | não | revisao | proposto |
| CA-D4 | Avaliação com os dois caminhos. | Texto ainda não aprovado. | — | sim | — | — | proposto |
| CA-D2 | Cliente sem conta. | Texto ainda não aprovado. | — | — | — | — | proposto |
| CA-D3 | Ficha nova não sobrescreve. | Texto ainda não aprovado. | — | — | — | — | proposto |
| CA-D6 | Ledger de estrelas. | Texto ainda não aprovado. | — | — | — | — | proposto |
| CA-D7 | Presente. | Texto ainda não aprovado. | — | — | — | — | proposto |
| CA-D8 | Saldo manual. | Texto ainda não aprovado. | — | — | — | — | proposto |
| CA-D9 | Indicação. | Texto ainda não aprovado. | — | — | — | — | proposto |
| CA-PROD | Ambiente de produção. | Texto ainda não aprovado. | — | sim | não | humano | proposto |
| CA-PORTAO | Portão de dados reais. | Texto ainda não aprovado. | — | sim | não | humano | proposto |
| CA-REL | Release para `main`. | Texto ainda não aprovado. | — | sim | não | revisao | proposto |
