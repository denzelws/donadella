# 01 — Visão do Protótipo (congelada)

## Produto
Aplicação web mobile-first em Angular. A tela inicial é a Ficha de Anamnese, o formulário que abre na interface. Anamnese é o ato de preenchê-la.

## Objetivo da primeira entrega
Disponibilizar um demo funcional em endereço público e fixo para que a
profissional teste usabilidade, interface e praticidade do preenchimento,
como se fosse uma cliente.

## Usuários e contexto
- Cliente preenche pelo celular antes de uma mudança capilar.
- Profissional capilar avalia o histórico para decidir os próximos passos.
- Hoje o processo é em papel: duplo deslocamento, perda das fichas de papel,
  dificuldade de busca (~50 clientes), bloco pesado, risco de molhar/cair química.

## Fluxo futuro (referência, fora do protótipo)
Cliente recebe link via WhatsApp, preenche em casa, profissional avalia
antes do deslocamento. Protótipo simula apenas o preenchimento via endereço fixo.

## Limites explícitos do protótipo
- Sem login, sem painel, sem busca, sem histórico persistido.
- Sem links com token, sem banco definitivo, sem upload de fotos.
- Sem registro de teste de mechas e sem qualquer decisão sobre teste.
- Apenas dados fictícios. Nenhum dado real de saúde.
- Privacidade: texto explicativo demonstrativo. Consentimento LGPD efetivo fica para o MVP.

## Teste de mechas (princípio)
- Não é obrigatório para todas as clientes.
- Decisão 100% humana da profissional, com base em histórico + condições + procedimento desejado.
- Exemplos (cabelos loiros, troca de química) são contextuais, nunca regra automática.
- Protótipo apenas garante dados suficientes para essa avaliação humana futura.
- Nenhuma lógica automática no protótipo ou no MVP.
