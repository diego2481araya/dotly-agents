"""
Cliente de dot-ly via Supabase.
dot-ly usa Supabase directamente — auth con email/password, queries via PostgREST.
"""
import httpx
from typing import Optional
from datetime import datetime, timedelta
import os

DOTLY_SUPABASE_URL = "https://dakmagbqqrlvaqeegtnt.supabase.co"
DOTLY_ANON_KEY = os.getenv(
    "DOTLY_SUPABASE_ANON_KEY",
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRha21hZ2JxcXJsdmFxZWVndG50Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjgyNTY0NDQsImV4cCI6MjA4MzgzMjQ0NH0.qBPAsatKt-S2OacemV8kMeRp3ShTB1Wvd-VJVfUKdlQ"
)


class DotlyClient:
    def __init__(self, email: str, password: str):
        self.email = email
        self.password = password
        self._token: Optional[str] = None
        self._token_expires: Optional[datetime] = None
        self.business_id: Optional[str] = None

    async def _ensure_token(self):
        if self._token and self._token_expires and datetime.now() < self._token_expires:
            return
        async with httpx.AsyncClient() as client:
            resp = await client.post(
                f"{DOTLY_SUPABASE_URL}/auth/v1/token?grant_type=password",
                headers={"apikey": DOTLY_ANON_KEY, "Content-Type": "application/json"},
                json={"email": self.email, "password": self.password},
                timeout=15.0,
            )
            resp.raise_for_status()
            data = resp.json()
            self._token = data["access_token"]
            self._token_expires = datetime.now() + timedelta(seconds=data["expires_in"] - 60)

    def _headers(self) -> dict:
        return {
            "apikey": DOTLY_ANON_KEY,
            "Authorization": f"Bearer {self._token}",
            "Content-Type": "application/json",
        }

    async def _get(self, table: str, params: dict = None) -> list:
        await self._ensure_token()
        async with httpx.AsyncClient() as client:
            resp = await client.get(
                f"{DOTLY_SUPABASE_URL}/rest/v1/{table}",
                headers=self._headers(),
                params=params or {},
                timeout=20.0,
            )
            resp.raise_for_status()
            return resp.json()

    # ── Business ──────────────────────────────────────────────────────────
    async def get_business(self) -> dict:
        rows = await self._get("subscriber_businesses", {"limit": "1"})
        if rows:
            self.business_id = rows[0]["id"]
        return rows[0] if rows else {}

    # ── Clientes / CRM ────────────────────────────────────────────────────
    async def get_clients(self, limit: int = 100) -> list:
        return await self._get("sub_clients", {"limit": str(limit), "order": "created_at.desc"})

    async def get_leads(self, limit: int = 50) -> list:
        return await self._get("sub_leads", {"limit": str(limit), "order": "created_at.desc"})

    # ── Facturación / Finanzas ────────────────────────────────────────────
    async def get_invoices(self, limit: int = 100, status: Optional[str] = None) -> list:
        params = {"limit": str(limit), "order": "created_at.desc"}
        if status:
            params["status"] = f"eq.{status}"
        return await self._get("sub_invoices", params)

    async def get_pending_invoices(self) -> list:
        return await self.get_invoices(status="pending")

    async def get_invoice_items(self, invoice_id: str) -> list:
        return await self._get("sub_invoice_items", {"invoice_id": f"eq.{invoice_id}"})

    async def get_expenses(self, limit: int = 100) -> list:
        return await self._get("sub_expenses", {"limit": str(limit), "order": "created_at.desc"})

    async def get_payments(self, limit: int = 50) -> list:
        return await self._get("sub_payments", {"limit": str(limit), "order": "created_at.desc"})

    # ── POS / Ventas ──────────────────────────────────────────────────────
    async def get_pos_sales(self, limit: int = 100) -> list:
        return await self._get("sub_pos_sales", {"limit": str(limit), "order": "created_at.desc"})

    async def get_pos_sale_items(self, sale_id: str) -> list:
        return await self._get("sub_pos_sale_items", {"sale_id": f"eq.{sale_id}"})

    # ── Inventario ────────────────────────────────────────────────────────
    async def get_inventory(self, limit: int = 200) -> list:
        return await self._get("sub_inventory", {"limit": str(limit)})

    async def get_inventory_stock(self) -> list:
        return await self._get("sub_inventory_stock", {"limit": "500"})

    async def get_products(self, limit: int = 200) -> list:
        return await self._get("sub_products", {"limit": str(limit)})

    # ── Citas / Agenda ────────────────────────────────────────────────────
    async def get_appointments(self, limit: int = 50) -> list:
        return await self._get("sub_appointments", {"limit": str(limit), "order": "start_time.desc"})

    # ── Planilla / Empleados ──────────────────────────────────────────────
    async def get_workers(self) -> list:
        return await self._get("sub_workers", {"limit": "100"})

    async def get_payroll_runs(self, limit: int = 10) -> list:
        return await self._get("sub_payroll_runs", {"limit": str(limit), "order": "created_at.desc"})

    # ── Marketing ─────────────────────────────────────────────────────────
    async def get_meta_campaigns(self) -> list:
        return await self._get("sub_meta_campaigns", {"limit": "50"})

    async def get_content_pieces(self, limit: int = 20) -> list:
        return await self._get("sub_content_pieces", {"limit": str(limit), "order": "created_at.desc"})

    # ── Resumen ejecutivo (para agentes) ─────────────────────────────────
    async def get_business_snapshot(self) -> dict:
        """Snapshot completo del negocio para alimentar agentes IA."""
        business = await self.get_business()
        invoices = await self.get_invoices(limit=50)
        pending = [i for i in invoices if i.get("status") == "pending"]
        paid = [i for i in invoices if i.get("status") == "paid"]
        clients = await self.get_clients(limit=200)
        leads = await self.get_leads(limit=50)

        total_revenue = sum(i.get("total", 0) for i in paid)
        pending_amount = sum(i.get("total", 0) for i in pending)

        return {
            "business": {
                "name": business.get("business_name"),
                "description": business.get("description"),
                "industry": business.get("hacienda_activity_code"),
                "currency": business.get("currency"),
                "country": business.get("country"),
            },
            "finance": {
                "total_revenue_paid": total_revenue,
                "pending_amount": pending_amount,
                "pending_invoices_count": len(pending),
                "total_invoices": len(invoices),
            },
            "crm": {
                "total_clients": len(clients),
                "total_leads": len(leads),
            },
            "raw": {
                "recent_invoices": invoices[:5],
                "recent_clients": clients[:5],
            }
        }
