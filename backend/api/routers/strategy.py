from fastapi import APIRouter, BackgroundTasks, HTTPException
from pydantic import BaseModel
from typing import Optional
from agents.weekly_strategy import run_weekly_strategy

router = APIRouter()


class BusinessProfile(BaseModel):
    name: str
    industry: str
    description: str
    targetMarket: str
    teamSize: int = 1
    monthlyRevenue: Optional[float] = None


class StrategyRequest(BaseModel):
    businessProfile: BusinessProfile
    dotlyMetrics: Optional[dict] = None
    userId: str


@router.post("/weekly/generate")
async def generate_weekly_strategy(request: StrategyRequest, background_tasks: BackgroundTasks):
    """Genera la estrategia semanal completa del negocio."""
    background_tasks.add_task(
        run_weekly_strategy,
        request.businessProfile.model_dump(),
        request.dotlyMetrics,
    )
    return {"message": "Estrategia semanal en proceso", "status": "queued"}


@router.post("/weekly/generate/sync")
async def generate_weekly_strategy_sync(request: StrategyRequest):
    """Genera la estrategia semanal de forma síncrona (para testing)."""
    try:
        result = await run_weekly_strategy(
            request.businessProfile.model_dump(),
            request.dotlyMetrics,
        )
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
