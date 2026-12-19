# Research — Dona Della

Status: **concluída — aguardando aprovação.** Nenhum conceito foi gerado; nenhum SVG foi construído.
Base: briefing v2 aprovado. Pendências da Discovery seguem pendentes (seção 8).

Método da Skill: Fase 2 — ver categoria, listar clichês, mapear palavras, escolher tipos de marca
(`SKILL.md` fases 2–3; `references/mark-types.md` §12; `references/library-guide.md` §2).

Regra observada: os 1.432 logos da biblioteca foram usados **somente para análise de construção,
composição e linguagem**. Nada foi copiado, traçado ou adaptado.

---

## 1. Panorama — convenções visuais do segmento

### 1.1 Observações de mercado (fontes externas)

O segmento de hair studios e salões independentes converge para um repertório estreito:

- **Wordmark como protagonista.** Marcas de beleza autorais apoiam-se no nome em tipografia tratada,
  com ou sem monograma de apoio. A recomendação recorrente é: se houver símbolo, que seja simples e
  subordinado ao nome — nunca competindo com ele em peso visual.
- **Duas vozes tipográficas dominantes:** (a) serifas editoriais de alto contraste para luxo/moda;
  (b) sans geométricas limpas com tracking generoso para minimalismo moderno. Scripts caligráficos
  fluidos aparecem como terceira voz, associada a "arte manual" e feminilidade.
- **Paleta contida e quente:** neutros (preto, branco, marfim, nude, cinza-carvão) com um acento
  suave (dourado, rosé/blush, terracota, sálvia). No máximo duas cores no logo.
- **Formatos sociais primeiro:** monograma circular ou inicial emoldurada que funcione como avatar,
  carimbo e marca d'água — pensado para Instagram antes da fachada.
- **Tendência 2025–2026:** luxo minimalista substituindo brasões ornamentados; marcas desenhadas
  para etiquetas pequenas e letreiros grandes com a mesma construção.

Fontes: Salon Logo Design Guide (logodesignxperts.com); "25 Hair Salon Logo Ideas 2026" (pixelsmark.com);
"Complete Guide" 2026 (en.wilogo.com/blog/logo-coiffeur); Saltd Studio; Indepth NZ.

### 1.2 Observações da biblioteca da Skill (estudo interno de construção)

A biblioteca tem viés tecnológico (dev 21%, frameworks 17%), portanto **não representa o segmento
de beleza** — foi usada para estudar construção, não convenção de salão:

- Tipos mais comuns: abstrato 23,5%, combinação 20,6%, pictórico 20,2%, letterform 15,2%,
  wordmark 9,9%, lettermark 3%, emblema 3,8%. (~9 em 10 lockups são horizontais largos;
  ~3 em 4 ícones são quase quadrados — símbolo + lockup horizontal é o par padrão.)
- Cor: mediana de 2 cores; ~75% usam 3 ou menos; ~47% dos ícones isolados usam cor única.
  Gradientes em ~19%. Matiz dominante: azul ~22%, vermelho ~13%, mono ~13%.
- Técnicas dominantes: contenção 32%, espaço negativo 20%, monolinha 17%.
- Tipografia com texto (541 arquivos): sans geométrica 49%, caixa baixa 36%, maiúsculas 32%.
- Marcas exemplares de construção mínima: `vercel-icon.svg` (um triângulo), `patreon.svg`
  (barra + círculo = P), `pagekit.svg` (quadrado com um entalhe = P), `medium-icon.svg`
  (três elipses), `npm-icon.svg` (n vazado em quadrado sólido).
- Busca por "beauty/hair/salon" na biblioteca retornou **zero** resultados relevantes;
  busca por "hair" retornou apenas falsos positivos técnicos. **Limitação registrada:**
  a comparação com concorrentes (shelf test) precisará ser feita com material de mercado,
  não com a biblioteca.

Comandos executados (somente leitura/análise):
`--list-values`, `--summary`, `--query "beauty hair salon"`, `--subject "hair"`,
`--mood elegant`, `--mood minimal`, `--color red --mood minimal`,
`--type wordmark --type-style serif`, `--type lettermark`, `--query "D"`,
`--type wordmark --exemplary`, `--color red --max-colors 2 --no-gradient`,
`--industry health --summary`, `--industry design-creative --summary`.

### 1.3 Marcas de outros segmentos — autonomia e protagonismo com sofisticação

Casos recentes analisados como referência de **linguagem** (não de forma a copiar):

- **Rare Beauty (Established, 2020):** wordmark quieto + monograma circular que ecoa o produto;
  serif editorial de apoio; tons foscos quentes. Beleza como honestidade, não aspiração.
- **A Glam You (Desygnative):** serif refinada + ícone geométrico de iniciais; base monocromática
  com acento mínimo. Empoderamento declarado como "beleza autêntica".
- **Lush by Khiona:** serif + monograma circular; preto e dourado. Força + feminilidade.
- **Oleu (KL Studio):** monograma fluido entrelaçado + serif arejada. Intimidade e tato.
- **Muloni Elements:** sistema de monograma "M" + serif + variação selo circular; monograma
  pensado para embalagem e digital. Posicionamento "Boss"/empreendedora.
- **RO&RE (Brandlic):** um vermelho profundo carrega tudo; serif + monograma RR desenhado
  do pequeno para o grande (etiqueta → fachada).
- **Equilox (2025):** monograma "E" construído em grade geométrica com correção óptica;
  vermelho de marca + sistema mono/reverso.
- **Wabi-Sabi (Behance, 2025):** monograma circular fluido; carmim profundo = paixão contida.
- **SOŌS (2025):** marca circular + preto/vermelho com contenção.

Padrão comum: **autonomia e protagonismo são transmitidos por contenção** (pouca cor, muito
espaço em branco, tipografia segura), não por gestos expansivos ou símbolos de "força".

---

## 2. Clichês e padrões a evitar

| # | Clichê | Por que evitar | Exceção admitida |
|---|---|---|---|
| C1 | Tesoura, pente, secador, mecha de cabelo literal | Clip-art da categoria; zero diferenciação; envelhece rápido | Nenhuma — fora dos limites |
| C2 | Silhueta feminina / rosto de perfil | Reduz a marca a "beleza feminina genérica"; conflita com protagonismo adulto | Nenhuma |
| C3 | Script caligráfico fluido como wordmark principal | Convenção mais saturada do segmento; ilegível em 16–32 px; transmite "delicadeza", não autonomia | Somente se houver customização estrutural forte — hipótese fraca |
| C4 | Coroa ("cabelo é coroa"), brilho/sparkle, flor de lótus | Infantiliza ou "princesifica" a autonomia | Nenhuma |
| C5 | Monograma DD entrelaçado em moldura ornamental | "Parece toalha de hotel": genérico premium sem ideia | Somente com construção própria e sem moldura decorativa |
| C6 | Dourado + preto + script = "luxo" automático | Fórmula mais repetida do segmento; dourado em digital imprime mal | Nenhuma para a marca principal |
| C7 | Gradientes e sombras para "dar vida" ao fio | Viram lama em baixa resolução e bordado; escondem forma fraca | Nenhuma no master (versão flat obrigatória) |
| C8 | Iniciais genéricas em sans geométrica sem modificação | Qualquer concorrente digita igual; sem proteção nem memória | Somente com customização (ligadura, corte, contraforma) |
| C9 | Símbolo + wordmark em pesos iguais competindo | Falta de hierarquia; ilegível à distância | Hierarquia obrigatória: um elemento lidera |
| C10 | Rosa-choque/blush como "feminilidade" padrão | Estereótipo de gênero; contraria sofisticação adulta | Avaliar apenas como acento secundário, nunca como cor principal |

---

## 3. Oportunidades de diferenciação

1. **O vermelho como território vago.** O segmento usa dourado, rosé e neutros; vermelho profundo
   é raro em studios independentes e, na biblioteca geral, representa só ~13% das marcas.
   Um vermelho contido + neutro escuro/quente pode ser o gancho de memória da marca.
2. **Wordmark autoral em vez de símbolo literal.** O segmento abusa de ícones; um nome
   bem construído com um gesto próprio (ligadura, corte, contraforma) já diferencia.
3. **Monograma DD com ideia, não entrelaço decorativo.** D+D oferece espelho, repetição rítmica
   e contraformas — material para lettermark/letterform com conceito, não enfeite.
4. **Equilíbrio mechas × saúde como tensão projetável.** Transformação (direção, movimento,
   contraste) + cuidado (contenção, ritmo, precisão) podem virar parâmetros formais
   (ex.: traço decidido com espaçamento calmo), sem ilustrar fio ou tesoura.
5. **"Dona" como proprietária, não tratamento.** Tipografia contemporânea de voz adulta
   (serifa editorial ou sans com contraste) afasta a leitura "senhora antiquada" sem
   precisar de símbolo explicativo.
6. **Sistema desde o dia um.** Lockup horizontal + versão empilhada + símbolo/monograma
   quadrado para avatar: o padrão de mercado e da biblioteca (~9/10 lockups largos,
   ~3/4 ícones quadrados). Poucos studios entregam isso com rigor.

---

## 4. Direções tipográficas possíveis

Critério da Skill (`references/typography.md`): testar o nome em 20–40 famílias, julgar
**combinações de letras** (não letras isoladas), ritmo e leitura em tamanho pequeno.

O que o nome "Dona Della" oferece (mecânica, não conceito):

- Aliteração D/D e terminação "a/a": ritmo repetitivo natural.
- "ll" duplo: par vertical que aceita ligadura ou ritmo marcado.
- "D" maiúsculo: curva + haste — boa matéria para letterform/monograma.
- "o", "e", "a": contraformas redondas que aceitam um gesto interno pontual.
- Comprimento (10 letras + espaço): pede versão empilhada ou monograma para avatar.

Três direções a testar na fase de Conceitos (hipóteses, não decisões):

- **T1 — Serifa editorial contemporânea.** Voz adulta e sofisticada; afasta "antiquada".
  Risco: fragilidade de filetes em 16 px — exige corte óptico para tamanhos pequenos.
  Referência de construção: `koa.svg` (serifa fina de alto contraste).
- **T2 — Sans com contraste ou grotesca tratada.** Moderna, confiante, neutra o bastante
  para o vermelho liderar. Exige customização obrigatória (uma ligadura, um corte,
  um terminal) para não ser genérica. Referência: `adyen.svg`, `nextjs.svg`, `stripe.svg`
  (customização mínima que torna o nome inconfundível).
- **T3 — Híbrida sob medida.** Base neutra + um gesto editorial pontual (ex.: um "a" de
  duplo andar distinto, "ll" ligado). Maior potencial autoral; maior custo de construção.

Descartada por ora: script principal (C3). Admitida apenas como estudo de contraste,
não como direção.

---

## 5. Recomendações — wordmark e monograma

### Wordmark (recomendado como base — Skill `mark-types.md` §12, regra 1)

- Nome de ~10 letras, distintivo, desconhecido: **wordmark ou combinação liderada por wordmark**
  é a decisão-padrão da Skill. O nome precisa ser aprendido; escondê-lo atrás de símbolo
  atrasa o reconhecimento de um studio novo.
- Construção: preto primeiro, sem `<text>` no arquivo final (paths com contornos);
  pesos consistentes, ângulos exatos, correções ópticas (overshoot, finos horizontais).
- 80% de acabamento na apresentação de conceitos; refinamento total só na direção escolhida.

### Monograma / lettermark DD (recomendado como par, não como substituto)

- Resolve avatar, carimbo, etiqueta e favicon — usos que o wordmark longo não cobre.
- Química de letras: D+D tem espelho e repetição; evitar entrelaço decorativo (C5).
  Buscar **uma ideia em uma frase** (ex.: a ser definida na fase de Conceitos).
- Referências de economia construtiva: `patreon.svg` (barra + círculo),
  `npm-icon.svg` (letra vazada em sólido), `pinterest.svg` (letra = objeto sem ser literal).

### Hipótese de tipos de marca a explorar (mínimo dois, conforme a Skill)

1. **Wordmark autoral / combinação** (base recomendada).
2. **Lettermark-monograma DD ou letterform D** (par compacto).
3. Terceira via a definir nos conceitos (ex.: wordmark com contraforma de espaço negativo).

Emblema/selo e mascote: **não recomendados** — ilegíveis em pequeno e incompatíveis
com sofisticação minimalista. Abstrato puro: **não recomendado agora** — exige grande
exposição para ser aprendido, inadequada a um studio novo (Skill §6/§10, biblioteca §3).

---

## 6. Avaliação cromática — o vermelho (hipótese, não decisão)

Posição: **hipótese em teste.** Nenhum tom aprovado; nenhuma decisão tomada.

### 6.1 Observação de mercado

- Vermelho transmite energia, ousadia, liderança e apetite; riscos: agressividade, alerta,
  dívida (Skill `references/color.md` §2). Em beleza, vermelho profundo comunica
  **paixão contida e confiança** (casos Wabi-Sabi, RO&RE, Equilox).
- Na biblioteca geral, vermelho é o 2º matiz mais comum (~13%) atrás do azul (~22%) —
  mas no **segmento de studios** ele é raro (dourado/rosé/neutros dominam). Distinção
  por subversão de categoria: onde todos são rosé, vinho/carmim destaca.
- Casos recentes usam **um vermelho + neutro** (preto/branco), nunca vermelho + dourado +
  rosa juntos. Contenção é o que o torna sofisticado.

### 6.2 Tonalidades a investigar (faixas, não valores finais)

- **Carmim / bordô profundo:** adulto, editorial, menos agressivo que vermelho puro;
  funciona em fundo claro e como reverso.
- **Vermelho-tijolo / terroso:** ponte entre transformação (quente) e saúde/cuidado
  (terroso); menos "alerta" que o vermelho primário.
- **Vermelho puro / sinal:** força máxima, risco máximo (vulgaridade, alerta, cansaço visual).
  Manter como limite de teste, não como favorito.

### 6.3 Combinações com neutros (a testar em folha de prova, não a decidir agora)

- Tinta quente (grafite amarronzado) para texto + papel quente (off-white/mar fim) de fundo.
- Vermelho reservado a acento e ao monograma; wordmark principal em tinta.
- Versões obrigatórias desde o conceito: preto sólido, branco reverso, mono tinta.
  Se o conceito só funciona em vermelho, o conceito é fraco (Skill `color.md` §1).

### 6.4 Riscos e pré-requisitos

- Contraste: vermelho sobre branco precisa de profundidade suficiente para texto pequeno;
  testar 3:1 mínimo no lockup (Skill §7).
- Reprodução: vermelhos vivos estouram o gamut CMYK; exigir especificação HEX/RGB/CMYK/Pantone
  e prova impressa antes de qualquer decisão (Skill §6). Bordado e vinil deslocam o tom —
  versões 1-cor resolvem.
- Cultura: verificar com a decisora associações pessoais e da clientela antes de fixar o tom.
  **Limitação:** sem público confirmado, a validação cultural fica pendente.

---

## 7. Matriz de critérios para os conceitos

Cada um dos 8–12 conceitos será pontuado de 1–5 nestes critérios (Skill fase 3:
clareza da ideia, distinção, simplicidade, relevância, força em pequeno):

| # | Critério | Passa se… | Fonte |
|---|---|---|---|
| M1 | Ideia única em uma frase | Explicável em uma frase; sem parágrafo | SKILL.md fase 3 |
| M2 | Autonomia sem literalidade | Evoca protagonismo/identidade sem desenhar mulher, coroa, mecha, tesoura | Briefing v2 |
| M3 | Equilíbrio transformação × cuidado | Não pende só para cor/moda nem só para clínica/saúde | Briefing v2 |
| M4 | Sofisticação minimalista própria | Não recorre a script + dourado, nem a sans genérica sem gesto | Briefing v2; C3/C6/C8 |
| M5 | "Dona" contemporânea | Voz adulta sem leitura antiquada | Briefing v2 §atenção |
| M6 | Distinção no segmento | Não confundível com salão genérico; passa no shelf test | SKILL.md fase 5 |
| M7 | Força em 16–24 px | Silhueta legível; sem filete < ~1/48 da marca; sem microdetalhe | Testing checklist |
| M8 | Monocromia e reverso | Funciona em preto sólido e branco; cor é bônus | Color §1; fase 4 |
| M9 | Sem clichês C1–C10 | Zero ocorrência; exceção só com justificativa | Seção 2 |
| M10 | Construção vetorial | Ângulos exatos, pesos consistentes, furos com even-odd, sem `<text>`/filtros no final | SVG construction |
| M11 | Sistema desde o início | Prevê lockup horizontal + versão compacta/avatar | Mark-types §10 |
| M12 | Risco declarado | Cada conceito finalista traz 1 risco honesto | Checkpoint Skill fase 6 |

Corte: só os 3 mais fortes **e mais diferentes entre si** avançam para construção em SVG.

---

## 8. Limitações (dependem de pendências da Discovery)

1. **Público:** sem ele, tom de voz, contraste e validação cultural do vermelho ficam provisórios.
2. **Preço e diferencial competitivo:** sem eles, "sofisticada" não se ancora (discreta ×
   ousada × clássica) e o shelf test não tem concorrentes nomeados.
3. **Aplicações reais:** sem a lista (avatar, cartão, fachada, bordado…), os testes de escala
   usam cenários-padrão da Skill, não os usos efetivos.
4. **Decisor e slogan/"Studio":** afetam lockups e hierarquia; conceitos evitarão travar
   esses pontos (versões com e sem "Studio" previstas).
5. **Vermelho:** tom, obrigatoriedade e associações pessoais pendentes — tratado como hipótese.

---

## Fontes e referências consultadas

**Skill (instalação local `.cursor/skills/logo-design/`, commit `9e92d67`):**
SKILL.md (fases 1–7, checkpoint); `references/discovery-brief.md`; `references/process.md`;
`references/mark-types.md`; `references/typography.md`; `references/color.md`;
`references/principles.md` (consulta); `references/library-guide.md`;
`references/testing-checklist.md` (base da matriz M7–M10).

**Biblioteca (análise, sem cópia):** 1.432 arquivos; consultas listadas em §1.2;
arquivos citados como estudo de construção: `vercel-icon.svg`, `patreon.svg`,
`pagekit.svg`, `medium-icon.svg`, `npm-icon.svg`, `pinterest.svg`, `koa.svg`,
`adyen.svg`, `nextjs.svg`, `stripe.svg`, `wire.svg`, `100tb.svg`. Licenças de terceiros —
ver `TRADEMARKS.md` da Skill.

**Mercado (acesso em 2026-12-07):**
- https://www.logodesignxperts.com/salon-logos/
- https://www.pixelsmark.com/blog/hair-salon-logo-ideas
- https://en.wilogo.com/blog/logo-coiffeur
- https://www.saltdstudio.com/blog/create-unique-hair-salon-logo-and-branding
- https://indepth.co.nz/hair-salon-logo-ideas-why-your-branding-is-probably-scaring-people-away-pf
- https://www.behance.net/gallery/240438279/WABI-SABI-Logo-Design
- https://www.behance.net/gallery/234030445/SOOS-Sushi-Shop-Brand-Identity-Packaging
- https://nmekinistudio.app/work/equilox
- https://brandlic.studio/rore-branding/
- https://www.daveartstudio.com/portfolio/lush-by-khona
- https://klestudio.com/case-studies/oleu-brand-identity
- https://contra.com/p/2ks2ZQsA-a-glam-you-beauty-visual-identity-and-brand-design
- https://mindsparklemag.com/designs/rare-beauty
- https://brittneycampbell.com/portfolio/muloni-elements/

**Não consultado / fora de escopo desta fase:** teste de mechas, dados do protótipo,
documentos do Harness como referência estética (Harness é fonte só para a aplicação).
