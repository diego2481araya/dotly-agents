from anthropic import Anthropic
from typing import Optional
from datetime import date
import json

client = Anthropic()

RESEARCH_PROMPT = """Eres un especialista en mercados LATAM. Analiza las tendencias actuales para el negocio descrito.

Devuelve SOLO un JSON con esta estructura:
{
  "trends": ["tendencia 1", "tendencia 2", "tendencia 3"],
  "consumer_insights": ["insight 1", "insight 2"],
  "opportunities": ["oportunidad 1", "oportunidad 2", "oportunidad 3"]
}"""

COMPETITOR_PROMPT = """Eres un analista de inteligencia competitiva para negocios LATAM.

Devuelve SOLO un JSON con esta estructura:
{
  "gaps": ["gap 1", "gap 2", "gap 3"],
  "differentiators": ["diferenciador 1", "diferenciador 2"],
  "content_angles": ["ángulo 1", "ángulo 2", "ángulo 3"]
}"""

STRATEGY_PROMPT = """Eres el estratega de contenido de dotly agents. Con base en el research y análisis competitivo,
genera el plan semanal completo para el emprendedor.

Devuelve SOLO un JSON con esta estructura exacta:
{
  "weekOf": "string con la semana actual",
  "summary": "resumen ejecutivo de 2-3 oraciones",
  "priorities": ["prioridad 1", "prioridad 2", "prioridad 3"],
  "keyInsights": ["insight 1", "insight 2", "insight 3"],
  "contentPlan": [
    {
      "platform": "linkedin|instagram|tiktok|twitter",
      "type": "video|image|carousel|text",
      "topic": "tema del contenido",
      "hook": "primera línea gancho",
      "scheduledFor": "Lun 9am"
    }
  ]
}

Genera exactamente 6 piezas de contenido variadas entre plataformas."""


async def run_weekly_strategy(business_profile: dict, dotly_metrics: Optional[dict] = None) -> dict:
    industry = business_profile.get("industry", "servicios")
    name = business_profile.get("name", "el negocio")
    description = business_profile.get("description", "")
    target = business_profile.get("targetMarket", "emprendedores LATAM")
    team_size = business_profile.get("teamSize", 1)

    metrics_context = ""
    if dotly_metrics:
        finance = dotly_metrics.get("finance", {})
        crm = dotly_metrics.get("crm", {})
        metrics_context = (
            f"\nMétricas actuales del negocio:"
            f"\n- Ingresos pagados: {finance.get('total_revenue_paid', 'N/A')}"
            f"\n- Facturas pendientes: {finance.get('pending_invoices_count', 0)}"
            f"\n- Clientes activos: {crm.get('total_clients', 0)}"
            f"\n- Leads en pipeline: {crm.get('total_leads', 0)}"
        )

    # ── Llamada 1: Market Research ──────────────────────────────
    research_resp = client.messages.create(
        model="claude-haiku-4-5-20251001",
        max_tokens=800,
        system=RESEARCH_PROMPT,
        messages=[{
            "role": "user",
            "content": (
                f"Negocio: {name}\nIndustria: {industry}\nDescripción: {description}"
                f"\nMercado objetivo: {target}{metrics_context}"
            )
        }],
    )
    try:
        research = json.loads(research_resp.content[0].text.strip())
    except json.JSONDecodeError:
        research = {"trends": [], "consumer_insights": [], "opportunities": []}

    # ── Llamada 2: Competitor Intel ─────────────────────────────
    competitor_resp = client.messages.create(
        model="claude-haiku-4-5-20251001",
        max_tokens=600,
        system=COMPETITOR_PROMPT,
        messages=[{
            "role": "user",
            "content": (
                f"Negocio: {name} | Industria: {industry} | Target: {target}\n"
                f"Tendencias identificadas: {', '.join(research.get('trends', []))}"
            )
        }],
    )
    try:
        competitor = json.loads(competitor_resp.content[0].text.strip())
    except json.JSONDecodeError:
        competitor = {"gaps": [], "differentiators": [], "content_angles": []}

    # ── Llamada 3: Estrategia + Content Plan ────────────────────
    strategy_resp = client.messages.create(
        model="claude-sonnet-4-6",
        max_tokens=2048,
        system=STRATEGY_PROMPT,
        messages=[{
            "role": "user",
            "content": (
                f"Negocio: {name}\nIndustria: {industry}\nEquipo: {team_size} persona(s)\nTarget: {target}"
                f"{metrics_context}\n\n"
                f"Research de mercado:\n{json.dumps(research, ensure_ascii=False)}\n\n"
                f"Análisis competitivo:\n{json.dumps(competitor, ensure_ascii=False)}"
            )
        }],
    )

    raw = strategy_resp.content[0].text.strip()
    try:
        strategy = json.loads(raw)
    except json.JSONDecodeError:
        strategy = {
            "weekOf": f"Semana del {date.today().strftime('%d de %B')}",
            "summary": raw[:300],
            "priorities": [],
            "keyInsights": research.get("opportunities", []),
            "contentPlan": [],
        }

    return strategy
