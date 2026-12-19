# Plano detalhado — F0 (fundação visual) e F1 (biblioteca compartilhada)

Infraestrutura da integração. Não inclui campos das seções (P1–P6 seguem
individuais). Nenhum código será tocado antes da sua aprovação deste plano.

## F0 — Fundação visual

**Escopo:** `src/design-tokens.css` (tokens de `official-tokens.md`), fontes
woff2 em `public/fonts/`, logo aprovado em `public/brand/`, shell Dona Della
(header sticky + progresso + rodapé fixo) aplicado às 3 rotas, remoção das
cores atuais (`#6b3f5c`, `#f7f4f2`). Textos das telas placeholder mantidos.

**Fora de escopo:** campos, revisão dinâmica, conclusão, boas-vindas (texto
final vem depois desta base).

**Validação:** build + testes atuais verdes; 360px sem rolagem nas 3 rotas;
progresso confere com a etapa; logo nítido; `CA-M01`/`CA-O01` no que existe;
nenhum texto traduzido; nenhuma menção a teste.

## F1 — Biblioteca compartilhada

**Escopo:** `src/app/shared/form/` com `text-field` (variantes default/filled/
error), `card-radio`, `radio-grid`, `checkbox-group`, `choice-chips`,
`textarea-field`, `strand-illustration`; cada um com spec isolado de estados
(default, selecionado, erro, foco visível, desabilitado). Extração guiada
pela seção 2 do export (contém quase todas as variantes).

**Fora de escopo:** ligar componentes ao `AssessmentState` (isso é P1–P6).

**Validação:** specs por variante; página de demonstração temporária **ou**
specs com hospedeiro de teste (a definir — demonstração temporária não vai
para a base final); labels em pt-BR; erro com `role="alert"`; foco visível
nos controles `sr-only`; 48px mínimos.

## Relatório por entrega

Alterações, testes + resultados, evidências visuais a 360px, critérios
atendidos, limitações. Sem iniciar a etapa seguinte sem aprovação explícita.
