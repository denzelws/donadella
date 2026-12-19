# Mapa de integração Stitch → Angular

Fonte de verdade do projeto: `docs/01–08` congelados + `HARNESS.md`.
Este arquivo é operacional da integração visual — não altera documentos congelados.

## Decisões aprovadas (2026-12-07)

1. **Boas-vindas como estado inicial de `/anamnese`, sem nova rota.** A rota
   `/anamnese` exibe a apresentação antes da Seção 1. Conteúdo obrigatório:
   apresentar a Ficha, explicar brevemente o funcionamento, informar as seis
   seções, destacar a revisão antes da conclusão. Proibido: prometer
   salvamento automático (o protótipo é só estado em memória) e informar
   duração estimada sem validação — o "~4 min" e o "respostas ficam salvas"
   do export **não** entram no texto.
2. **Conclusão sem design.** Nenhuma interface definitiva no Angular antes da
   proposta complementar no Stitch ser aprovada. Ver `conclusion-brief.md`.
3. **Sistema visual oficial:** identidade `branding/dona-della/approved/` +
   `cores.md` + export Stitch. Sem Tailwind, sem paleta nova. Logo horizontal
   pequena (`dona-della-horizontal-small-*`) onde couber em 24–48 px.
4. **Arquitetura aprovada:** shell compartilhado, componentes reutilizáveis de
   formulário, `AssessmentState` existente, Reactive Forms, revisão dinâmica,
   SVG próprios, fontes locais. Rotas `/anamnese`, `/revisao`, `/conclusao`
   preservadas. HTML exportado é referência, não código de produção.
5. **Controle:** F0/F1 são infraestrutura; P1–P8 seguem individuais com
   aprovação própria, sem agrupar. Cada entrega: alterações, testes,
   evidências visuais, critérios, limitações.

## Matriz Stitch → Angular

| Elemento do Stitch | Destino Angular | Estratégia | Observações |
|---|---|---|---|
| Config Tailwind repetida nos 8 `<head>` | `src/styles.css` + novo `src/design-tokens.css` | Reescrever tokens como variáveis CSS, sem Tailwind | Angular não tem Tailwind; adicionar seria dependência nova |
| Fontes Google CDN (Cormorant Garamond + DM Sans) | `public/fonts/` + `angular.json` | Auto-hospedar woff2 | CDN conflita com LGPD/offline |
| Material Symbols CDN (8 glyphs) | `src/app/shared/icons/` (SVG próprios) | Trocar fonte por SVG inline | Uso pequeno e fechado |
| Logo base64 embutido | `public/brand/dona-della-horizontal-*.svg` (cópia do aprovado) | Usar vetor aprovado, nunca o base64 | Variante small para 24–48 px |
| App shell (header sticky + progresso + rodapé fixo) | `AssessmentPage` como shell das 6 seções + cabeçalho extraído | Reaproveitar `AssessmentState` (`currentStep`, `isFirst/isLast`, `next/previous`) | `ReviewPage`/`CompletionPage` recebem o mesmo shell |
| Boas-vindas | Estado inicial de `/anamnese` (decisão 1) | Sem rota nova | Texto sem promessa de salvamento e sem duração |
| Campos seções 1–6 | Componentes de questão + Reactive Forms em `saveSection()` | Reaproveitar `AssessmentState` e `SECTIONS`; campos faltam (P1–P6) | Export inicia preenchido — Angular inicia vazio/não marcado |
| Rádio cartão/grade, checkbox grupo, chips, textarea, input erro | `src/app/shared/form/` (6–7 componentes, extraídos da seção 2) | Extrair uma vez, reutilizar nas demais | `data-component-id` do Stitch já nomeia as variantes |
| Seletor visual de tipo de fio (4 SVG) | `hair-type-picker` com SVG em arquivos próprios | Reutilizar paths fora do HTML gigante | Único asset ilustrativo; validar contraste do selecionado |
| Revisão (6 cartões + Editar) | `ReviewPage` dinâmica lendo `draft()` | `goTo(id)` + `routerLink /anamnese`, nunca copiar hrefs | Hrefs do export (`../02-…`) estão quebrados fora do Stitch |
| Finalidade + confirmação separadas | `ReviewPage`: `card-notice` + checkbox reativo | Atende `CA-PR01/02` e `CA-C01` | Redação do Stitch aguarda validação da profissional |
| Conclusão | `CompletionPage` segue placeholder até decisão 2 | Não inventar layout | Link `../09-conclusao/…` do export não existe no pacote |

## Lacunas abertas

- Texto final das boas-vindas (redação a propor em F0).
- Layout da conclusão (ver `conclusion-brief.md`).
- Unificação de fundo decidida: `#F7F3EE` (surface do Stitch) — ver
  `official-tokens.md`.
