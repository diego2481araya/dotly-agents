from anthropic import Anthropic
from typing import Optional
import json

client = Anthropic()

MEETING_SYSTEM_PROMPT = """Eres el Meeting Agent de Co-So. Tu trabajo es analizar transcripciones de reuniones
y extraer valor estructurado para el emprendedor.

Dado el transcript de una reunión, debes devolver un JSON con:
- title: título descriptivo de la reunión
- summary: resumen ejecutivo en 3-5 oraciones
- keyDecisions: lista de decisiones tomadas
- actionItems: lista de items con {task, assignee, dueDate, priority}
- followUpNeeded: boolean
- nextMeetingDate: fecha sugerida si aplica
- sentiment: positive/neutral/negative

Responde SOLO con el JSON, sin texto adicional."""


async def analyze_meeting(transcript: str, participants: list[str], business_context: Optional[str] = None) -> dict:
    """
    Analiza el transcript de una reunión y extrae resumen, decisiones y action items.
    El resultado se agenda automáticamente en el calendario.
    """

    context_prompt = ""
    if business_context:
        context_prompt = f"\nContexto del negocio: {business_context}"

    participants_str = ", ".join(participants) if participants else "No especificados"

    response = client.messages.create(
        model="claude-sonnet-4-6",
        max_tokens=2048,
        system=MEETING_SYSTEM_PROMPT,
        messages=[
            {
                "role": "user",
                "content": (
                    f"Participantes: {participants_str}{context_prompt}\n\n"
                    f"Transcript:\n{transcript}"
                ),
            }
        ],
    )

    raw = response.content[0].text.strip()
    try:
        return json.loads(raw)
    except json.JSONDecodeError:
        return {"error": "No se pudo parsear la respuesta", "raw": raw}


async def generate_followup_email(meeting_summary: dict, recipient: str, sender_name: str) -> str:
    """Genera el email de seguimiento post-reunión."""

    response = client.messages.create(
        model="claude-sonnet-4-6",
        max_tokens=1024,
        messages=[
            {
                "role": "user",
                "content": (
                    f"Genera un email de seguimiento profesional en español para {recipient}.\n"
                    f"Remitente: {sender_name}\n"
                    f"Resumen de la reunión: {json.dumps(meeting_summary, ensure_ascii=False)}\n\n"
                    "El email debe: agradecer el tiempo, resumir los puntos clave, listar los action items "
                    "acordados con fechas, y proponer siguiente paso concreto. Tono profesional pero cálido."
                ),
            }
        ],
    )

    return response.content[0].text
