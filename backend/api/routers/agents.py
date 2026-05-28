from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Optional
from agents.meeting_agent import analyze_meeting, generate_followup_email

router = APIRouter()


class MeetingAnalysisRequest(BaseModel):
    transcript: str
    participants: list[str] = []
    businessContext: Optional[str] = None
    userId: str


class FollowUpEmailRequest(BaseModel):
    meetingSummary: dict
    recipient: str
    senderName: str


@router.post("/meeting/analyze")
async def analyze_meeting_endpoint(request: MeetingAnalysisRequest):
    """Analiza transcript de reunión y extrae resumen, decisiones y to-dos."""
    try:
        result = await analyze_meeting(
            request.transcript,
            request.participants,
            request.businessContext,
        )
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/meeting/followup-email")
async def generate_followup(request: FollowUpEmailRequest):
    """Genera email de seguimiento post-reunión."""
    try:
        email = await generate_followup_email(
            request.meetingSummary,
            request.recipient,
            request.senderName,
        )
        return {"email": email}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/list")
async def list_agents():
    """Lista todos los agentes disponibles con su estado."""
    return {
        "agents": [
            {"id": "weekly-strategy", "name": "Estrategia Semanal", "category": "research", "status": "idle"},
            {"id": "market-research", "name": "Market Research", "category": "research", "status": "idle"},
            {"id": "competitor-analysis", "name": "Análisis Competitivo", "category": "research", "status": "idle"},
            {"id": "content-strategist", "name": "Content Strategist", "category": "content", "status": "idle"},
            {"id": "meeting-agent", "name": "Meeting Agent", "category": "operations", "status": "idle"},
            {"id": "icp-builder", "name": "ICP Builder", "category": "sales", "status": "idle"},
            {"id": "email-outreach", "name": "Email Outreach", "category": "sales", "status": "idle"},
            {"id": "whatsapp-bot", "name": "WhatsApp Bot", "category": "whatsapp", "status": "active"},
            {"id": "cfo-agent", "name": "CFO Agent", "category": "finance", "status": "idle"},
            {"id": "inventory-agent", "name": "Inventory Agent", "category": "operations", "status": "idle"},
        ]
    }
