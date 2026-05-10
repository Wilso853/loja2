# Loja Digital - Fullstack Suporte + Backend

Incluído nesta versão:

## Frontend
- Botão WhatsApp de suporte no checkout
- Botão WhatsApp de suporte em Minhas Compras
- Botão WhatsApp no painel admin por pedido
- PWA básico para instalar como aplicativo
- Manifest + service worker
- Ícones básicos do app

## Admin
- Admin destacado no topo da sidebar
- Lista de usuários com admin primeiro
- Clear/arquivar pedidos para não acumular na lista principal
- Filtro para ver pedidos limpos
- Notificações para admin em novo pedido
- Notificações para cliente quando pedido for aprovado/rejeitado
- Cupom funcionando no checkout

## Backend Node.js
Pasta `backend/` criada com:
- Express
- Firebase Admin
- WhatsApp Cloud API preparado
- Webhook WhatsApp
- Webhook de pagamento
- Ticket de suporte

## Deploy do frontend

```powershell
firebase deploy --only hosting --project lucifer-e83b3
```

## Deploy das regras

```powershell
firebase deploy --only firestore --project lucifer-e83b3
```

## Backend local

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

## Importante
O backend precisa de credenciais reais:
- WhatsApp Cloud API da Meta
- serviceAccountKey.json do Firebase
- credenciais do gateway M-Pesa/eMola quando integrares pagamento automático
