# Anamnese capilar

A linguagem do preenchimento capilar da Dona Della no protótipo.

## Language

**Protótipo**:
A demonstração funcional, em endereço público e fixo, do preenchimento capilar no celular, para a **Profissional** testar usabilidade como se fosse a **Cliente**. Não guarda histórico, não decide teste de mechas e só usa dados fictícios.
_Avoid_: MVP, produto operacional, discovery

**Cliente**:
O único ator dentro do **Protótipo**, a pessoa que preenche pelo celular antes de uma mudança capilar, mesmo quando quem testa é a **Profissional**.
_Avoid_: paciente

**Profissional**:
Avaliadora externa: julga fora do **Protótipo** e não é ator do software. No **Protótipo**, ela testa o preenchimento como se fosse a **Cliente**.
_Avoid_: administradora, operadora

**Ficha de Anamnese**:
O formulário que abre na interface.
_Avoid_: anamnese

**Ficha**:
O artefato.
_Avoid_: anamnese, formulário

**Anamnese**:
O processo de preencher a **Ficha de Anamnese**.
_Avoid_: ficha

**Rascunho**:
As respostas da **Ficha** enquanto a página do **Protótipo** está aberta. Fechar ou recarregar a página descarta o **Rascunho**.
_Avoid_: ficha guardada, histórico

**Confirmação**:
O ato da **Cliente** que encerra a demonstração do **Protótipo**.
_Avoid_: envio, recebimento

**Conclusão**:
O fim da demonstração do **Protótipo**, depois da **Confirmação**.
_Avoid_: ficha recebida, envio
