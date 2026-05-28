from fastapi import APIRouter, HTTPException, Header
from typing import Optional
from services.dotly_client import DotlyClient

router = APIRouter()


def _client(email: str, password: str) -> DotlyClient:
    return DotlyClient(email=email, password=password)


@router.get("/snapshot")
async def get_snapshot(
    x_dotly_email: Optional[str] = Header(None),
    x_dotly_password: Optional[str] = Header(None),
):
    """Snapshot completo del negocio — alimenta todos los agentes."""
    if not x_dotly_email or not x_dotly_password:
        return {"error": "Credenciales dot-ly no proporcionadas", "connected": False}
    try:
        client = _client(x_dotly_email, x_dotly_password)
        return await client.get_business_snapshot()
    except Exception as e:
        raise HTTPException(status_code=502, detail=str(e))


@router.get("/business")
async def get_business(
    x_dotly_email: Optional[str] = Header(None),
    x_dotly_password: Optional[str] = Header(None),
):
    if not x_dotly_email or not x_dotly_password:
        return {"connected": False}
    try:
        client = _client(x_dotly_email, x_dotly_password)
        return await client.get_business()
    except Exception as e:
        raise HTTPException(status_code=502, detail=str(e))


@router.get("/invoices/pending")
async def get_pending_invoices(
    x_dotly_email: Optional[str] = Header(None),
    x_dotly_password: Optional[str] = Header(None),
):
    if not x_dotly_email or not x_dotly_password:
        return {"error": "dot-ly no conectado"}
    try:
        client = _client(x_dotly_email, x_dotly_password)
        return await client.get_pending_invoices()
    except Exception as e:
        raise HTTPException(status_code=502, detail=str(e))


@router.get("/clients")
async def get_clients(
    x_dotly_email: Optional[str] = Header(None),
    x_dotly_password: Optional[str] = Header(None),
):
    if not x_dotly_email or not x_dotly_password:
        return {"error": "dot-ly no conectado"}
    try:
        client = _client(x_dotly_email, x_dotly_password)
        return await client.get_clients()
    except Exception as e:
        raise HTTPException(status_code=502, detail=str(e))


@router.get("/inventory")
async def get_inventory(
    x_dotly_email: Optional[str] = Header(None),
    x_dotly_password: Optional[str] = Header(None),
):
    if not x_dotly_email or not x_dotly_password:
        return {"error": "dot-ly no conectado"}
    try:
        client = _client(x_dotly_email, x_dotly_password)
        return await client.get_inventory()
    except Exception as e:
        raise HTTPException(status_code=502, detail=str(e))
