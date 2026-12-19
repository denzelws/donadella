# Três finalistas — comparação (v2, preto e branco)

Status: **aguardando escolha.** Esboços de conceito (~70–80%). Nenhuma decisão de cor,
nenhum refinamento óptico final, nenhum Brand Kit.

Prancha: `board.png` (v2) · `renders/board-v1.png` (v1) · detalhes em `renders/*-detail.png`.
Arquivos: `sketches/*.svg` (v2) · `sketches/v1/*.svg`. Gerador: `build_concepts.py`.

Todas as letras foram construídas como vetores próprios (retângulos e arcos de elipse),
sem fontes, sem `<text>` e sem nenhuma referência traçada.

---

## A — Hastes · wordmark de alto contraste

**Ideia:** hastes altas e firmes, todas na mesma altura (D, d, l, l), desenham a postura
de quem é dona de si. A haste grossa representa a transformação e a junção fina representa o cuidado.

- **"Dona Della":** o D maiúsculo tem a mesma altura das ascendentes, criando um ritmo
  D · D · l · l de colunas iguais, e o espaço entre as palavras fica preservado.
- **"donadella":** quatro ascendentes (d, d, l, l) marcam o compasso da palavra contínua.
- **Monograma DD:** o bojo do primeiro D passa a ser a haste do segundo. É uma força só
  sustentando as duas letras, um traço compartilhado e não um entrelaçamento.

**Por que serve:** é a voz mais editorial e sofisticada das três (M4, M5); afasta a leitura
"Dona = senhora" pela proporção de moda; minimalista sem script nem dourado (M9).

**Riscos:** pode lembrar o display art déco. Os filetes e a altura de x pequena ficam frágeis
em 14–16 px (M7), então a marca precisaria de um corte óptico para tamanhos pequenos. Para ser
autoral, ainda falta um gesto próprio em uma letra, a definir no refinamento.

## B — Núcleo · wordmark monolinear unicase

**Ideia:** todas as curvas nascem do mesmo círculo. O núcleo é constante (identidade e
cuidado) e a forma ao redor muda (transformação). Dentro de cada palavra, as letras redondas
se tocam, formando uma corrente de núcleos iguais.

- **"Dona Della":** D unicase na altura de x, letras se tocando dentro de cada palavra e
  espaço amplo entre as palavras. As duas palavras aparecem como dois blocos autônomos.
- **"donadella":** uma única corrente contínua de círculos.
- **Monograma Dd:** D e d frente a frente, de bojo encostado em bojo. A mesma forma em
  duas posturas.

**Por que serve:** é a composição mais leve e aberta; a ideia de núcleo constante traduz
cuidado e identidade sem símbolo (M2, M3); monoline funciona em bordado e gravação (M8).

**Riscos:** é a mais próxima de uma geométrica genérica (C8), e a assinatura depende do
toque entre as letras. O D unicase pode ler como versalete. Em tamanhos pequenos, os toques
fecham as junções, então a marca precisa de uma versão com espaçamento aberto.

## C — Linha de luz · wordmark de peso com corte

**Ideia:** uma única linha de luz atravessa o nome na mesma altura. A mecha aparece como luz
e não como fio desenhado, e cada letra continua inteira.

- **"Dona Della":** a linha corta as duas palavras e continua implícita no espaço entre elas.
- **"donadella":** a linha corre sem interrupção pela palavra contínua; é a versão mais coesa.
- **Monograma DD:** dois D pesados atravessados pela mesma linha, que liga as duas letras.

**Por que serve:** é a mais distinta no segmento, onde não há salão pesado e cortado (M6), e a
mais forte em 14–16 px (M7). Equilibra transformação (luz) com cuidado (letra íntegra), e o
conceito pode virar sistema: a linha pode aparecer em padrões, sinalização e movimento (M11).

**Riscos:** pode ler como estêncil ou esportivo, perdendo sofisticação. Lockups acima de 4,5:1
exigem versão empilhada. Linhas horizontais em marcas conhecidas exigem verificação de semelhança.

---

## Comparação rápida

| | A Hastes | B Núcleo | C Linha de luz |
|---|---|---|---|
| Voz | Editorial, moda | Leve, aberta | Firme, contemporânea |
| Melhor composição | "Dona Della" | "donadella" | "donadella" |
| Força em 16 px | Fraca (precisa de corte óptico) | Média | Forte |
| Distinção no segmento | Média–alta | Média | Alta |
| Ligação com o significado | Postura / protagonismo | Identidade constante | Transformação visível |
| Risco principal | Art déco / fragilidade | Genérico | Estêncil / esportivo |

**Recomendação:** **C** como direção principal, por distinção e robustez, com uma ressalva:
no refinamento, reduzir o peso e afinar a linha para não perder sofisticação. **A** é
a alternativa se a prioridade for o tom editorial acima da robustez.

## Notas técnicas (estado de esboço)

- Auditoria da Skill (`svg_audit.py`, saída em `renders/svg-audit-v2.txt`): 1 cor, sem
  gradientes, 20–103 âncoras e nota heurística de 98–99/100. A auditoria **não detecta** que as peças
  ainda são caminhos sobrepostos, sem união booleana, nem que C usa `clipPath`.
  Ambas as questões são aceitáveis no conceito e serão resolvidas no refinamento.
- Não foi feito: correções ópticas (overshoot fino, compensação de junções), kerning fino,
  shelf test contra concorrentes nomeados (pendente de Discovery) e teste de cor.
