# Modelo de PR da Leva 1

O agente trabalha em branch própria e entrega direto na `release/leva-1`.
Antes de entregar, roda typecheck, lint, testes e build localmente.
A `release/leva-1` não exige pull request. A proteção bloqueia force-push e deleção.
O merge humano é o PR `release/leva-1` → `main`.
Esse PR exige pull request, CI completo e mutation testing.
Use este modelo nesse PR.
O Mermaid entra só se a mudança tiver média complexidade: fluxo, estado, token, login, envio, foto ou migration.
PR trivial, como texto ou tracker, pode ir sem diagrama.

## Modelo

```md
## O que este PR faz
Em 3 a 5 linhas: o bloco entregue e o critério ou tema.

## Etapas do sistema
1. O que a pessoa faz.
2. O que o sistema decide.
3. O que fica gravado.
4. O que é recusado.

Se o PR mexe em tela, acrescente:
5. Quais peças visuais entram: cor, fonte, botão, espaçamento.
A identidade aprovada não se redesenha neste PR.

## Diagrama
Só se a complexidade for média.

```mermaid
flowchart TD
  A[Início] --> B{Decisão}
  B -->|não| C[Recusa]
  B -->|sim| D[Segue]
```

## Como provar
- Teste automatizado, ou
- Passo manual curto

## Sensível?
sim/não
Se sim: token, `/admin`, consentimento, foto ou migration.

## Dados
Somente fictícios.

## Fora deste PR
O que ficou de propósito para depois.

## CI
Na entrega para a `release/leva-1`: typecheck, lint, testes e build locais.
No PR `release/leva-1` → `main`: CI completo e mutation testing barram o merge.
```

## Regras leves do PR

- Entrega direta na `release/leva-1`, a partir de branch própria
- Antes: typecheck, lint, testes e build locais
- `release/leva-1`: sem pull request obrigatório; bloqueia force-push e deleção
- Merge humano no PR `release/leva-1` → `main`
- Esse PR exige pull request, CI completo e mutation testing
- Um bloco revisável
- Linguagem fácil nas etapas
- Sem redesign de marca
- Sem dado real
- Sem push para `demo`

## Exemplo curto, CA-INF

```md
## O que este PR faz
Sobe a base da Leva 1: Angular, NestJS, Postgres e CI simples.

## Etapas do sistema
1. A pessoa sobe o ambiente de desenvolvimento.
2. O Angular continua buildando.
3. A API responde saúde.
4. O Postgres sobe e aceita migration do zero.
5. O CI roda install, typecheck, lint, unit e build.

## Diagrama

```mermaid
flowchart TD
  A[Branch própria] --> B[Typecheck lint testes build]
  B --> C[Entrega direta na release]
  C --> D[PR da release para a main]
  D --> E[CI completo e mutation testing]
```

## Como provar
Typecheck, lint, testes e build locais antes da entrega na release.
No PR para a main: CI completo e mutation testing.

## Sensível?
sim — migration e configuração

## Dados
Somente fictícios.

## Fora deste PR
Token, login, ficha persistida e foto.

## CI
Na release, as checagens são locais.
Na main, CI completo e mutation testing barram o merge.
```
