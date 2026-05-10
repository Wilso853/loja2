# Backend Node.js - Loja Digital

Este backend prepara o sistema para:

- WhatsApp Cloud API oficial
- Bot de suporte
- Webhooks de pagamento M-Pesa/eMola/gateway
- Tickets de suporte
- Atualização automática de pedidos

## Instalação

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

## Arquivo de credenciais Firebase

Cria um arquivo:

```text
backend/serviceAccountKey.json
```

No Firebase Console:
Project Settings → Service accounts → Generate new private key

Nunca publiques este arquivo no GitHub.

## Rotas

### Teste

```http
GET /
```

### Enviar WhatsApp

```http
POST /api/whatsapp/send
{
  "to": "258865167171",
  "message": "Olá"
}
```

### Webhook WhatsApp

```http
GET /webhook/whatsapp
POST /webhook/whatsapp
```

### Webhook pagamento

```http
POST /webhook/payment
```

Quando a API de pagamento confirmar uma transação, este endpoint pode atualizar o pedido para `pago`.

## Importante

Para WhatsApp oficial, precisas:
- Meta Developers
- WhatsApp Business API / Cloud API
- Phone Number ID
- Access Token
- Webhook URL pública

Para pagamento automático, precisas:
- Gateway M-Pesa/eMola
- credenciais reais
- callback/webhook URL
