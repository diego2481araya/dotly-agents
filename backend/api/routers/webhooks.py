from fastapi import APIRouter, Request

router = APIRouter()


@router.post("/dotly")
async def dotly_webhook(request: Request):
    """Recibe eventos de dot-ly (nueva factura, nuevo lead, pago recibido)."""
    payload = await request.json()
    event_type = payload.get("event")

    if event_type == "invoice.created":
        pass
    elif event_type == "lead.created":
        pass
    elif event_type == "payment.received":
        pass

    return {"received": True, "event": event_type}


@router.post("/recall")
async def recall_webhook(request: Request):
    """Recibe eventos de Recall.ai cuando termina una reunión."""
    payload = await request.json()
    event = payload.get("event")

    if event == "bot.done":
        transcript = payload.get("data", {}).get("transcript", "")
        pass

    return {"received": True}
