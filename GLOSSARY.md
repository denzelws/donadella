# Anamnese capilar

A linguagem do preenchimento capilar da Dona Della no protótipo e na Leva 1.

## Language

### Protótipo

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

### Leva 1

**Cliente**:
Na Leva 1, a pessoa que preenche a **Ficha** pelo link, sem conta no software.
_Avoid_: paciente, usuária

**Profissional**:
Na Leva 1, a avaliadora que entra no `/admin` e decide o destino da **Avaliação**. A decisão é sempre humana.
_Avoid_: administradora, operadora

**Ficha**:
O artefato enviado pela **Cliente**: versão, identificação, seções da anamnese, **Foto** opcional, **Consentimento** e **Confirmação**.
_Avoid_: anamnese, formulário

**Versão da Ficha**:
O número que distingue cada **Ficha** da mesma **Cliente**. Uma **Ficha** nova não substitui a anterior.
_Avoid_: revisão, overwrite

**Foto**:
Campo opcional da **Ficha**, recebido junto com as respostas.
_Avoid_: upload, anexo obrigatório

**Consentimento**:
O aceite explícito da **Cliente** para o tratamento dos dados da **Ficha**, separado da **Confirmação**.
_Avoid_: confirmação, ciência demonstrativa

**Confirmação**:
Na Leva 1, o ato da **Cliente** que declara o envio da **Ficha**, separado do **Consentimento**.
_Avoid_: consentimento, conclusão do protótipo

**Token**:
O acesso individual do link da **Ficha**. Vale 7 dias a partir da emissão, aceita um único envio e não reabre depois de usado.
_Avoid_: senha, sessão, código de login

**Envio**:
A entrega da **Ficha** pela **Cliente** com um **Token** ainda válido e ainda não usado.
_Avoid_: confirmação do protótipo

**Avaliação**:
O julgamento humano da **Profissional** sobre a **Ficha** enviada, nos dois caminhos de atendimento.
_Avoid_: decisão automática, score

**Estado da avaliação**:
A situação atual da **Avaliação**. Os estados são `enviada`, `em_avaliacao`, `teste_indicado`, `teste_registrado`, `aprovada`, `ajustes_solicitados` e `recusada`.
_Avoid_: decisao_final, aprovada_direto, status genérico

**Atendimento direto**:
O caminho em que a **Profissional**, em `em_avaliacao`, escolhe `aprovada`, `ajustes_solicitados` ou `recusada` sem indicar teste.
_Avoid_: aprovada_direto

**Teste presencial**:
O caminho em que a **Profissional** indica o teste (`teste_indicado`) e depois registra o resultado (`teste_registrado`) antes da decisão.
_Avoid_: teste automático, regra de mechas

**Decisão da profissional**:
A escolha humana que encerra aquela **Ficha**: `aprovada`, `ajustes_solicitados` ou `recusada`. O estado escolhido já é o final.
_Avoid_: decisao_final, decisão posterior como estado

**Conta permitida**:
A conta Google cujo e-mail coincide com o e-mail permitido da configuração. Só ela entra no `/admin`.
_Avoid_: qualquer conta Google, login por senha
