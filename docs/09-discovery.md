# 09 — Discovery

Status: Discovery fechada em 2026-12-20, por aprovação humana explícita.
Este arquivo registra o entendimento da Discovery e a ordem do backlog do MVP.
A seção 6 é a source of truth do backlog.
O protótipo continua governado por `docs/01`–`08` e `HARNESS.md`.
`docs/02`–`08` e `HARNESS.md` não foram reescritos.
O fechamento da Discovery não autoriza implementação do MVP agora.

Camadas neste arquivo:

- **Protótipo congelado** — só a demonstração de preenchimento que
  `docs/01-visao-prototipo.md` e o Harness já fixam.
- **Discovery operacional** — decisões aprovadas no fechamento.
- **dores-grill** — quatro resoluções de vocabulário do protótipo, aprovadas
  no fechamento.

## Análise

A rodada 1 estreitou o rótulo **protótipo congelado** para a demonstração de
preenchimento em `docs/01-visao-prototipo.md` e `HARNESS.md`. Token de 7 dias
foi para D1. A avaliação em 3 possibilidades e 2 caminhos foi para D4. A
fidelidade de 6 estrelas foi para D6–D8. A criação visual do Stitch foi para
as pendências 2 e 3.

As rotas atuais do protótipo continuam `/anamnese`, `/revisao` e `/conclusao`,
sem `:token` e sem `/admin` (`docs/05`). `docs/02` item 11 ainda diz
"confirmação explícita antes do envio", e o item 12 diz "conclusão sem
persistência". A resolução Q2, abaixo, fixa o sentido do protótipo sem editar
esse doc.

## Síntese da discovery — aprovada

Três rodadas concluídas. Nenhuma linha de código do MVP foi tocada neste
fechamento.

### 1. Decisões anteriores preservadas (não reabertas)

Rótulo **protótipo congelado**: só a demonstração de preenchimento que
`docs/01-visao-prototipo.md` e `HARNESS.md` já fixam. Endereço público e fixo;
a profissional testa o preenchimento como se fosse a cliente; dados fictícios;
sem login, painel, busca, histórico guardado, token, banco, foto ou decisão
sobre teste de mechas; a decisão do teste é humana e fica fora do protótipo;
sem lógica automática; P0–P8, uma etapa por vez; o MVP não se implementa agora.
Privacidade no protótipo: texto explicativo demonstrativo.

Saíram deste rótulo: token de 7 dias (D1); avaliação em 3 possibilidades e 2
caminhos (D4); fidelidade de 6 estrelas até o presente (D6–D8); criação visual
do Stitch (pendências 2 e 3). Sem multi-profissional e sem app nativo ficam
fora das duas levas, e não neste rótulo.

### 2. Decisões da Discovery

A ordem em que entram no desenvolvimento está na seção 6, source of truth do
backlog. Nenhuma delas autoriza implementação agora.

**D1 — Separação:** SPA Angular único; área pública (`/anamnese/:token`,
`/revisao`, `/conclusao`) + `/admin` com guard e mesmo deploy. API só aceita
submissão pública via token escopado. O token é individual, vale 7 dias,
aceita um único envio, invalida depois do envio, e erro após o envio pede
um novo link.

**D2 — Identidade:** cliente sem conta no MVP; reconciliação de recorrentes
por WhatsApp/nome; portal só se um recurso futuro exigir.

**D3 — Reuso:** nova ficha nunca sobrescreve; pode partir da anterior como
rascunho, com reconfirmação explícita dos sensíveis.

**D4 — Estados da avaliação:** `enviada → em_avaliação → [aprovada_direto |
teste_indicado | ajustes_solicitados | recusada]`; `teste_indicado →
teste_registrado → decisão_final`. Ajustes devolvem à cliente sem apagar
histórico; teste indicado ≠ aprovação. A cliente reenvia por um link novo.
O token usado permanece inválido. A ficha anterior permanece no histórico.
A nova ficha pode partir da anterior como rascunho, com reconfirmação
explícita dos sensíveis. O mesmo token não reabre. São 3 possibilidades
permanentes (aprovar, solicitar ajustes, recusar) e 2 caminhos complementares
(atendimento direto ou teste presencial). A decisão é sempre humana, sem
automação.

**D5 — Agendamento:** a profissional gerencia a disponibilidade; a cliente
escolhe entre janelas, com indisponíveis desabilitados. Sinal só Pix, 20%,
agendamento confirmado só após pagamento.

**D6 — Ledger de fidelidade:** cada estrela é lançamento imutável vinculado ao
evento (serviço concluído ou indicação convertida — duas origens, um
mecanismo); correção = novo lançamento de ajuste referenciando o original;
histórico consultável é a fonte de verdade. Seis estrelas acumuladas habilitam
o presente de D7.

**D7 — Presente:** ao acumular 6 estrelas, a profissional escolhe dentro do
cardápio fixo (hidratação/nutrição/reconstrução) a cada resgate.

**D8 — Acompanhamento:** a profissional informa o saldo pelo WhatsApp,
manualmente, no MVP, e confirma o presente no mesmo ato manual.

**D9 — Indicações:** estrela só para quem indicou, só após serviço concluído
da indicada. Entra na Leva 1, junto com as estrelas, porque a indicação é
primordial para o aumento de clientes.

### 3. Hipóteses (não são requisitos)

Validade das estrelas; automação de WhatsApp ("analisar posteriormente"); bot
de áudio (backlog sem escopo); reabertura de links; portal da cliente;
métricas/indicadores do negócio.

### 4. Pendências que seguem depois do fechamento

Estas pendências não reabrem a Discovery. Nada do MVP vira código de cliente
real sem elas, quando couber.

1. **Jurídico:** base legal e consentimento para dados sensíveis; política do
   sinal não-devolvido (e cancelamento pela profissional × pela cliente);
   retenção/exclusão. A foto, mesmo opcional, é dado sensível. A LGPD da
   empresa ainda não existe formalmente. O piso é o padrão de mercado:
   consentimento explícito no envio, retenção limitada e direito de exclusão.
   A foto é apagada logo após a entrega da ficha, ou em poucos dias. O texto
   da anamnese pode ficar retido por mais tempo. A base legal formal será
   definida quando houver cliente real. No desenvolvimento, dado fictício.
   A regra jurídica só vale com cliente real.
2. **Conclusão no Stitch** e texto final das boas-vindas (sem promessa de
   salvamento, sem "~4 min"). Inclui a criação visual dessa tela no Stitch,
   com fundo `#F7F3EE`.
3. **Divergência código × Stitch:** o protótipo usa Fraunces/Manrope
   (`src/fonts.css`, `src/design-tokens.css`); o aprovado no Stitch é
   Cormorant Garamond/DM Sans (`design/stitch/official-tokens.md`). A criação
   visual do Stitch, com esse par tipográfico e fundo `#F7F3EE`, não integra
   o protótipo congelado.
4. **Ajustes solicitados (fechada, Leva 1):** a cliente reenvia por um link
   novo. O token usado permanece inválido. A ficha anterior permanece no
   histórico. A nova ficha pode partir da anterior como rascunho, com
   reconfirmação explícita dos sensíveis. O mesmo token não reabre.

### 5. Entidades conceituais (não é schema)

`Client`, `Ficha de Anamnese` (registro futuro, imutável, versionado por
cliente), `AccessToken` (7 dias, uso único), `Evaluation` (estados D4 +
observações), `StrandTest`, `Appointment`, `Deposit` (Pix, 20%),
`LoyaltyEntry` (imutável, com origem e referência), `Reward` (resgate do
cardápio), `Referral` (Leva 1, com as estrelas). Relacionamento-chave: tudo
de fidelidade deriva de eventos, nunca de contadores editáveis.

Os nomes em inglês desta lista são entidades de produto futuro. O registro
futuro é a **Ficha de Anamnese**. No protótipo, **Ficha de Anamnese** é o
formulário que abre na interface, **Ficha** é o artefato e **Anamnese** é o
processo de preenchê-la.

### 6. Ordem do backlog

Source of truth do backlog. A demo foi testada pela profissional. O MVP não
começa com todas as funções juntas. Sem implementação agora.

**Leva 1, primeiro desenvolvimento:** D1 (token e painel) e D4 (avaliação nas
três possibilidades e nos dois caminhos). Inclui D2 e D3 como regras dessa
leva: cliente sem conta, ficha nova não sobrescreve a anterior. Entram também
D6, D7 e D8 (estrelas, presente e saldo) e D9 (indicação), porque estrelas e
indicação são primordiais para o aumento de clientes.

Decisões fechadas da Leva 1, ainda sem código:

1. Login da profissional por OAuth com Google. Sessão longa, um toque no
   celular. Sem e-mail e senha.
2. Banco relacional: PostgreSQL. Versão nova por ficha só quando a ficha for
   entregue dentro do prazo de uma semana. Ficha gerada e não preenchida que
   expirar é descartada, sem guardar rastro de abandono. O volume de clientes
   é baixo. Motivos: relacional, maduro, suporte nativo a JSON para a Ficha
   de Anamnese, e custo zero rodando local ou em container. Sem motivo para
   NoSQL num MVP solo.
3. Foto é campo opcional da Ficha de Anamnese, recebida junto com o
   formulário preenchido, sem etapa separada. Mesmo opcional, é dado sensível
   sob a LGPD. A foto é apagada logo após a entrega da ficha, ou em poucos
   dias, em vez de retenção por meses. O texto da anamnese pode ficar retido
   por mais tempo. A LGPD da empresa ainda não existe formalmente. O piso é
   o padrão de mercado: consentimento explícito no envio, retenção limitada
   e direito de exclusão. A base legal formal será definida quando houver
   cliente real. No desenvolvimento, dado fictício.
4. Back-end em NestJS, no lugar de Express. O Nest funciona como BFF.
   Motivo: há experiência profissional com Express, e nenhum projeto prático
   próprio. O projeto é pessoal, sem prazo de cliente, então vale aprender
   módulos e injeção de dependência num contexto controlado.

**Leva 2, só depois da Leva 1 desenvolvida:** D5 (agenda e Pix).

**Fora de requisito:** hipóteses da seção 3.

## dores-grill

Resoluções de vocabulário do protótipo. Aprovadas no fechamento da Discovery.

**Q1.** Ficha de Anamnese é o formulário que abre na interface. Ficha é o
artefato. Anamnese é o processo de preenchê-la. Não são sinônimos.

**Q2.** A confirmação encerra a demonstração. Não envia a ficha. Os rótulos
"Confirmo o envio das respostas para a profissional" e "Ficha recebida"
descrevem um recebimento que o protótipo não faz.

**Q3.** Enquanto a página está aberta, as respostas são um rascunho. Recarregar
ou fechar descarta. Não existe ficha guardada.

**Q4.** O único ator dentro do protótipo é a cliente, mesmo quando quem testa
é a profissional. A profissional julga fora do app.

### Inconsistência de UI

A revisão pede um envio, a conclusão age como recebimento, e a base diz que
nada persiste.

- `src/app/pages/review/review.html`: a ciência diz "Nenhum dado é enviado ou
  guardado"; a confirmação diz "Confirmo o envio das respostas para a
  profissional."
- `src/app/pages/completion/completion.html`: o título é "Ficha recebida" e o
  corpo diz que a profissional vai avaliar antes do atendimento. O aviso
  abaixo diz "Demonstração: nada foi enviado nem guardado."
- `src/app/pages/review/review.spec.ts` e `src/app/app.spec.ts` afirmam o
  título "Ficha recebida" junto com "nada foi enviado nem guardado".
- `docs/02` pede confirmação "antes do envio" e, no item seguinte, conclusão
  sem persistência.

Nenhuma dessas telas foi alterada no fechamento. A demo permanece como está.
