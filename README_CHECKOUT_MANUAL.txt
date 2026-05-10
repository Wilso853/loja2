LOJA2 - CHECKOUT MANUAL PRONTO

O que foi adicionado:
- Botão Comprar no site
- checkout.html
- minhas-compras.html
- Pedidos no Firestore com status pendente/pago/rejeitado
- Painel admin com aba Pedidos
- Aprovar/Rejeitar pagamento
- Download liberado apenas quando status = pago
- Sem Firebase Storage: usa link da imagem e link do arquivo digital

Depois de substituir os arquivos, execute:

firebase deploy --only hosting --project lucifer-e83b3

Para publicar as regras do Firestore:

firebase deploy --only firestore:rules --project lucifer-e83b3

Links:
Loja: https://lucifer-e83b3.web.app
Admin: https://admin-lucifer-e83b3.web.app

Observação:
No admin, ao cadastrar produto, coloque:
- Link da imagem do produto
- Link do arquivo digital

O cliente só verá o botão de baixar em Minhas compras depois que o admin aprovar o pagamento.
