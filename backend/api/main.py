from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager

from routers import agents, dotly, whatsapp, webhooks, strategy


@asynccontextmanager
async def lifespan(app: FastAPI):
    print("Co-So API starting up...")
    yield
    print("Co-So API shutting down...")


app = FastAPI(
    title="Co-So API",
    description="Backend de agentes IA para Co-So",
    version="0.1.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:3002", "https://dotly-agents.com", "https://coso.ai"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(agents.router, prefix="/agents", tags=["agents"])
app.include_router(strategy.router, prefix="/strategy", tags=["strategy"])
app.include_router(dotly.router, prefix="/dotly", tags=["dotly"])
app.include_router(whatsapp.router, prefix="/whatsapp", tags=["whatsapp"])
app.include_router(webhooks.router, prefix="/webhooks", tags=["webhooks"])


@app.get("/health")
async def health():
    return {"status": "ok", "service": "co-so-api"}
