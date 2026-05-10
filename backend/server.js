import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import fetch from "node-fetch";
import admin from "firebase-admin";
import fs from "fs";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const serviceAccountPath = process.env.FIREBASE_SERVICE_ACCOUNT_PATH || "./serviceAccountKey.json";

if (fs.existsSync(serviceAccountPath)) {
  const serviceAccount = JSON.parse(fs.readFileSync(serviceAccountPath, "utf8"));
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount)
  });
  console.log("Firebase Admin conectado.");
} else {
  console.warn("serviceAccountKey.json não encontrado. Rotas Firebase ficam limitadas.");
}

const db = admin.apps.length ? admin.firestore() : null;

app.get("/", (req, res) => {
  res.json({
    ok: true,
    message: "Backend da Loja Digital online",
    modules: ["whatsapp", "payments-webhook", "support", "orders"]
  });
});

/**
 * WhatsApp Cloud API Webhook Verification
 * Configurar este endpoint na Meta Developers.
 */
app.get("/webhook/whatsapp", (req, res) => {
  const mode = req.query["hub.mode"];
  const token = req.query["hub.verify_token"];
  const challenge = req.query["hub.challenge"];

  if (mode === "subscribe" && token === process.env.WHATSAPP_VERIFY_TOKEN) {
    return res.status(200).send(challenge);
  }

  return res.sendStatus(403);
});

/**
 * Recebe mensagens do WhatsApp.
 * Aqui podes criar bot de suporte, consultar pedidos pelo telefone/email, etc.
 */
app.post("/webhook/whatsapp", async (req, res) => {
  try {
    const body = req.body;
    console.log("Webhook WhatsApp:", JSON.stringify(body, null, 2));

    // TODO:
    // 1. Ler mensagem do cliente
    // 2. Identificar telefone
    // 3. Buscar pedidos no Firestore
    // 4. Responder automaticamente

    return res.sendStatus(200);
  } catch (error) {
    console.error("Erro WhatsApp webhook:", error);
    return res.sendStatus(500);
  }
});

/**
 * Enviar mensagem via WhatsApp Cloud API.
 */
app.post("/api/whatsapp/send", async (req, res) => {
  try {
    const { to, message } = req.body;

    if (!to || !message) {
      return res.status(400).json({ error: "Campos obrigatórios: to, message" });
    }

    const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
    const accessToken = process.env.WHATSAPP_ACCESS_TOKEN;

    if (!phoneNumberId || !accessToken) {
      return res.status(500).json({ error: "Credenciais WhatsApp não configuradas." });
    }

    const response = await fetch(`https://graph.facebook.com/v19.0/${phoneNumberId}/messages`, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${accessToken}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        messaging_product: "whatsapp",
        to,
        type: "text",
        text: { body: message }
      })
    });

    const data = await response.json();
    return res.status(response.status).json(data);
  } catch (error) {
    console.error("Erro ao enviar WhatsApp:", error);
    return res.status(500).json({ error: error.message });
  }
});

/**
 * Webhook genérico para pagamento.
 * Quando ligares M-Pesa/eMola/gateway, o provedor chama esta rota.
 */
app.post("/webhook/payment", async (req, res) => {
  try {
    if (!db) {
      return res.status(500).json({ error: "Firebase Admin não configurado." });
    }

    const payload = req.body;
    console.log("Pagamento recebido:", payload);

    const orderId = payload.orderId || payload.reference || payload.externalReference;
    const status = payload.status || payload.paymentStatus;

    if (!orderId) {
      return res.status(400).json({ error: "orderId/reference não recebido." });
    }

    const paid = ["paid", "success", "completed", "pago", "aprovado"].includes(String(status).toLowerCase());

    await db.collection("orders").doc(orderId).update({
      status: paid ? "pago" : "rejeitado",
      paymentGatewayPayload: payload,
      updatedAt: admin.firestore.FieldValue.serverTimestamp(),
      automaticPayment: true
    });

    return res.json({ ok: true, orderId, paid });
  } catch (error) {
    console.error("Erro webhook pagamento:", error);
    return res.status(500).json({ error: error.message });
  }
});

/**
 * Criar pedido de suporte interno.
 */
app.post("/api/support/ticket", async (req, res) => {
  try {
    if (!db) {
      return res.status(500).json({ error: "Firebase Admin não configurado." });
    }

    const { userEmail, productName, orderId, message } = req.body;

    const docRef = await db.collection("supportTickets").add({
      userEmail: userEmail || "",
      productName: productName || "",
      orderId: orderId || "",
      message: message || "",
      status: "aberto",
      createdAt: admin.firestore.FieldValue.serverTimestamp()
    });

    return res.json({ ok: true, ticketId: docRef.id });
  } catch (error) {
    console.error("Erro ao criar suporte:", error);
    return res.status(500).json({ error: error.message });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Backend rodando em http://localhost:${port}`);
});
