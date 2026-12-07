# 02 — Escopo Congelado (protótipo)

## IN — protótipo implementa
1. Formulário completo em seções, com progresso e voltar sem perda.
2. Identificação e contato.
3. Histórico capilar e químicas anteriores.
4. Saúde, couro cabeludo, alergias e sensibilidades.
5. Uso de prancha, secador, modelador + frequência de hidratação/reconstrução.
6. Problemas: queda, seborreia, dermatite, tricoptilose, tricotilomania,
   pediculose, triconodose, tricorrexis nodosa.
7. Procedimento/tratamento desejado.
8. Tipo de cabelo com exemplos visuais + cor natural, característica, densidade, textura.
9. Revisão completa das respostas antes de finalizar.
10. Campo demonstrativo de ciência de privacidade (separado, sem valor jurídico LGPD).
11. Confirmação explícita antes do envio.
12. Tela de conclusão sem persistência definitiva.

## OUT — vedado antecipar no protótipo
- Login da profissional, painel administrativo.
- Cadastro/busca de clientes, consulta de histórico.
- Geração de links individuais com token, validade, invalidação.
- Persistência definitiva em banco, upload de fotos.
- Registro de teste de mechas, status de teste, qualquer decisão sobre teste.
- Lógica automática que determine necessidade de teste a partir das respostas.
- Agendamento, pagamento, lembretes, multi-salão/equipe.

## MVP completo — evolução futura (não implementar agora)
- Profissional gera link individual no painel e envia via WhatsApp.
- Token individual, validade padrão 7 dias, um único envio por link.
- Invalidação após envio. Erro pós-envio = novo link. Sem reabertura nesta fase.
- Painel autenticado (e-mail/senha ou OAuth — avaliar mais simples).
- Avaliação com 3 possibilidades permanentes: aprovar, solicitar ajustes,
  recusar; complementada por 2 caminhos: atendimento direto OU necessidade de
  teste presencial + registro do resultado + decisão posterior.
- Upload de fotos, LGPD efetiva, retenção/exclusão.
