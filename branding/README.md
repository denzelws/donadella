# Branding

Frente de identidade visual, separada do código do protótipo (`src/`) e do Harness (`docs/`, `HARNESS.md`).

## Skill de referência

- Repositório: https://github.com/kaankiziltug/logo-design-skill
- Versão: commit `9e92d677c1c4b971c13f492d62d81a3de7d27442` (2026-12-07)
- Licença: MIT (código e referências). A biblioteca de logos não é coberta pela MIT; ver `TRADEMARKS.md` da Skill.
- Instalação local, não versionada (`.gitignore`): `.cursor/skills/logo-design/`
  - Copiado: `skills/logo-design/` integral (SKILL.md, references, scripts, templates, assets) + `LICENSE` e `TRADEMARKS.md` da raiz.
  - Não copiado: README da raiz, docs de demonstração, CI, evals, testes, ferramentas de empacotamento e tráfego.

Reinstalação:

```bash
git clone https://github.com/kaankiziltug/logo-design-skill.git /tmp/logo-design-skill
git -C /tmp/logo-design-skill checkout 9e92d677c1c4b971c13f492d62d81a3de7d27442
mkdir -p .cursor/skills
cp -a /tmp/logo-design-skill/skills/logo-design .cursor/skills/logo-design
cp /tmp/logo-design-skill/LICENSE /tmp/logo-design-skill/TRADEMARKS.md .cursor/skills/logo-design/
```

## Regras de uso

- Os 1.432 logos da biblioteca são marcas registradas de terceiros: uso exclusivo para estudo e comparação.
  Nunca copiar, traçar ou adaptar para a identidade Dona Della.
- Todo trabalho original fica em `branding/dona-della/`.
- `approved/` só recebe arquivos definitivos após escolha explícita de um conceito.

## Estrutura

```
branding/dona-della/
  discovery/    briefing e respostas
  research/     categoria, clichês, mapa de palavras
  concepts/     conceitos e SVGs em desenvolvimento
  validation/   auditorias e folhas de teste
  approved/     identidade aprovada (vazio até a escolha)
```
