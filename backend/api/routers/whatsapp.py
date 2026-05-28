from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Optional
import httpx
import json
from anthropic import Anthropic

router = APIRouter()
client = Anthropic()

EVOLUTION_API_URL = "http://localhost:8080"  # Self-hosted Evolution API


class WhatsAppMessage(BaseModel):
    number: str
    message: str
    instanceName: str = "coso-bot"


class IncomingWebhook(BaseModel):
    event: str
    instance: str
    data: dict


WHATSAPP_AGENT_SYSTEM = """Eres el asistente de WhatsApp de Co-So, el co-piloto IA para emprendedores LATAM.

Cuando un emprendedor te escribe:
- Si pregunta por métricas de su negocio, responde con los datos disponibles
- Si pide ayuda con contenido, genera ideas rápidas
- Si reporta una reunión, extrae los puntos clave
- Si pide el resumen semanal, entrega el briefing del negocio
- Siempre responde en español, de manera concisa y accionable
- Máximo 3 párrafos por respuesta (es WhatsApp, no un correo)"""


async def send_whatsapp_message(number: str, message: str, instance: str = "coso-bot"):
    """Envía un mensaje via Evolution API."""
    async with httpx.AsyncClient() as http_client:
        response = await http_client.post(
            f"{EVOLUTION_API_URL}/message/sendText/{instance}",
            json={"number": number, "text": message},
            timeout=15.0,
        )
        return response.json()


@router.post("/send")
async def send_message(payload: WhatsAppMessage):
    """Envía un mensaje de WhatsApp al emprendedor."""
    try:
        result = await send_whatsapp_message(payload.number, payload.message, payload.instanceName)
        return {"sent": True, "result": result}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/webhook/incoming")
async def handle_incoming_message(webhook: IncomingWebhook):
    """
    Procesa mensajes entrantes del emprendedor via WhatsApp.
    Canal A: Emprendedor ↔ Co-So (consultas, briefings, alertas)
    """
    if webhook.event != "messages.upsert":
        return {"ok": True}

    message_data = webhook.data
    from_number = message_data.get("key", {}).get("remoteJid", "").replace("@s.whatsapp.net", "")
    text = message_data.get("message", {}).get("conversation", "")

    if not text:
        return {"ok": True}

    response = client.messages.create(
        model="claude-haiku-4-5-20251001",
        max_tokens=512,
        system=WHATSAPP_AGENT_SYSTEM,
        messages=[{"role": "user", "content": text}],
    )

    reply = response.content[0].text
    await send_whatsapp_message(from_number, reply)

    return {"ok": True, "replied": True}


@router.post("/webhook/customer")
async def handle_customer_message(webhook: IncomingWebhook):
    """
    Canal B: Clientes del emprendedor ↔ su negocio via bot.
    Usa datos de dot-ly para responder preguntas sobre productos, citas, etc.
    """
    if webhook.event != "messages.upsert":
        return {"ok": True}

    return {"ok": True, "channel": "customer-bot"}
