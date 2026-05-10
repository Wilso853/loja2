LOJA2 - VERSÃO PROFISSIONAL

Melhorias incluídas:
- Dashboard admin moderno
- Valor total vendido
- Total de pedidos
- Pedidos pendentes
- Taxa de aprovação
- Gráfico simples de vendas por dia
- Top produtos vendidos
- Últimos pedidos
- Gestão de pedidos com filtro por status e pesquisa
- Aprovar/rejeitar pagamentos
- Gestão de usuários com bloquear/desbloquear
- Produtos com editar/remover
- Produto com status Publicado/Oculto
- Imagem por URL e arquivo digital por URL
- Área de ofertas e WhatsApp mantidas

Deploy:
firebase deploy --only hosting --project lucifer-e83b3

Se quiser publicar regras:
Garanta que firebase.json contém:
"firestore": { "rules": "firestore.rules" }

Depois:
firebase deploy --only firestore --project lucifer-e83b3
