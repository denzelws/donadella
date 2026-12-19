# C — Linha de luz · refinamento v3 (preto e branco)

Direção escolhida: **C — Linha de luz**, com peso reduzido e linha mais fina.
Assinatura principal: **"Dona Della"** (com espaço). Sem cor, sem Brand Kit.

## O que mudou da v2 (conceito) para a v3

| | v2 | v3 |
|---|---|---|
| Haste minúscula / horizontais | 30 / 24 | 24 / 20 (horizontais mais finas, correção óptica) |
| Haste do D / horizontais do D | 32 / 26 | 26 / 22 |
| Linha de luz | 7 unidades (60–67) | 5 unidades (58–63) |
| Overshoot das formas redondas | 1 | 1,5 acima e abaixo |
| Construção | peças sobrepostas + `clipPath` | **um contorno fechado por peça**, de arcos exatos e retas |
| Espaçamento | uniforme | lateral redonda/reta + kerning `Do` −2, `De` −2, `la` −1 |
| "e" | terminal radial | terminal horizontal; travessão encostado na linha de luz |

Como a linha de luz abre todos os olhos das letras, nenhuma peça tem furo, e cada letra
é formada por duas formas simples, uma acima e uma abaixo da linha.

## Arquivos

| Arquivo | Uso |
|---|---|
| `dona-della-v3-horizontal.svg` | Assinatura principal |
| `dona-della-v3-horizontal-small.svg` | Corte para tamanho pequeno: linha 9 un., espaçamento mais aberto (até ~40 px de altura) |
| `dona-della-v3-stacked.svg` | Versão empilhada (Dona / Della), para formatos quadrados |
| `dona-della-v3-monogram.svg` | Monograma DD secundário |
| `dona-della-v3-monogram-small.svg` | DD para avatar/favicon |
| `build_c_luz.py` | Gerador paramétrico (métricas no topo do arquivo) |

## Testes (Skill)

Saídas em `branding/dona-della/validation/`:
- `svg-audit-v3.txt`: 1 cor, 0 gradientes, sem texto vivo, sem filtros ou máscaras; nota 99–100/100.
  O aviso "extra-wide" (4,7:1) já é coberto pela versão empilhada e pelo DD.
- `preview-v3.html` e `preview-v3-part1..4.png`: escala de tamanhos, pixel test 16/32/48 px,
  fundos, monocromia, reverso, desfoque, espelhamento e rotação.

Resultados observados:
- **Monocromia e reverso:** funcionam. O conceito não depende de cor.
- **Desfoque:** a silhueta do nome se mantém.
- **Espelhado e girado 180°:** nenhuma leitura indesejada.
- **32 px:** o nome fica legível, mas a linha de luz praticamente desaparece. A partir de ~48 px
  ela aparece com clareza. O corte para tamanho pequeno e o DD resolvem essa faixa.
- **16 px:** o nome por extenso fica **ilegível**, como esperado para uma composição de 4,7:1.
  Nesse tamanho o uso correto é o DD.

## Pendências (dependem de aprovação ou da Discovery)

- Cor: o vermelho continua como hipótese, sem teste ainda.
- Teste de prateleira contra concorrentes nomeados (pendente na Discovery).
- Brand Kit, área de proteção, tamanhos mínimos e exportações: só após aprovação.
- Pesquisa de anterioridade de marca: recomendada com profissional, porque a Skill não garante.
- Mover os arquivos para `approved/`: só com escolha explícita da versão final.
