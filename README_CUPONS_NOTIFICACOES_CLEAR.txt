LOJA2 - CUPONS, NOTIFICAÇÕES E CLEAR DE PEDIDOS

Adicionado:
- Cupom funcionando no checkout
- Total final com desconto
- Pedido guarda cupom, desconto e valor final
- Notificação para admin quando novo pedido entra
- Notificação para cliente quando pedido é aprovado/rejeitado
- Admin aparece destacado no topo da sidebar
- Lista de usuários mostra admin primeiro com ícone
- Pedidos agora têm botão Clear
- Botão para limpar/arquivar pedidos visíveis
- Filtro para ver pedidos limpos/arquivados
- Regras Firestore atualizadas para coupons e notifications

Deploy:
firebase deploy --only hosting --project lucifer-e83b3

Regras:
firebase deploy --only firestore --project lucifer-e83b3
