# RESUMEN DE AGENTES IA — Proyecto co-so
## Estado actualizado — MVP en construcción

### PUERTOS
- Next.js web app: **http://localhost:3002**
- FastAPI backend: **http://localhost:8000** (por levantar)
- Evolution API: **http://localhost:8080** (requiere Docker)

### PARA CONECTAR WHATSAPP HOY
```bash
# 1. Agregar ANTHROPIC_API_KEY en agents/.env
# 2. Arrancar el bot:
cd whatsapp/baileys && node index.js
# Escanear QR → Baileys ya conecta con Claude automáticamente
```

---

## ESTRUCTURA DEL PROYECTO

```
co-so/                              # Raiz del monorepo (pnpm + turbo)
├── apps/
│   └── web/                        # Next.js 16 + React 19 + Tailwind (frontend)
├── backend/
│   ├── api/                        # API backend (vacío, listo para implementar)
│   └── jobs/                       # Jobs/workers (vacío, listo para implementar)
├── packages/
│   ├── ui/                         # Componentes UI compartidos
│   └── types/                      # Tipos TypeScript compartidos
├── agents/                         # Frameworks de agentes IA (Python)
│   ├── venv/                       # Python 3.12 virtual environment
│   ├── requirements.txt            # Todas las dependencias instaladas
│   ├── .env.example                # Template de variables de entorno
│   ├── crewai/example.py           # Agentes con roles (Investigador, Vendedor, Redactor)
│   ├── langgraph/example.py        # Flujos con estados y rutas condicionales
│   ├── autogen/example.py          # Conversacion multi-agente (Microsoft)
│   └── smolagents/example.py       # Agente web con búsqueda integrada
└── whatsapp/                       # Integraciones WhatsApp
    ├── evolution-api/              # Evolution API clonado (Node.js + Docker)
    └── baileys/                    # Baileys v7 instalado + index.js starter
        └── index.js                # Bot WhatsApp listo para conectar agente IA
```

---

## AGENTES INSTALADOS

### 1. CrewAI v1.14.5
**Ubicacion:** `agents/crewai/example.py`
**Funcion:** Orquesta equipos de agentes con roles especificos
**Agentes de ejemplo:**
- `Investigador de Mercado` → analiza clientes y oportunidades
- `Ejecutivo de Ventas` → califica leads y redacta propuestas
- `Redactor de Contenido` → genera posts, emails, contenido SEO
**Como activar:** `source agents/venv/bin/activate && python agents/crewai/example.py`
**Caso de uso MVP:** Pipeline de ventas automatizado (lead → calificacion → propuesta → contenido)

---

### 2. LangGraph v1.2.2
**Ubicacion:** `agents/langgraph/example.py`
**Funcion:** Flujos con estados, rutas condicionales y puntos de aprobacion humana
**De ejemplo:** Clasifica mensajes entrantes en VENTAS o SOPORTE automaticamente
**Como activar:** `source agents/venv/bin/activate && python agents/langgraph/example.py`
**Caso de uso MVP:** Router de mensajes WhatsApp → decide si responde IA o escala a humano

---

### 3. AutoGen v0.7.5 (Microsoft)
**Ubicacion:** `agents/autogen/example.py`
**Funcion:** Conversaciones multi-agente con humano en el loop
**Como activar:** `source agents/venv/bin/activate && python agents/autogen/example.py`
**Caso de uso MVP:** Asistente de negocio que responde preguntas estrategicas

---

### 4. SmolAgents v1.25.0 (HuggingFace)
**Ubicacion:** `agents/smolagents/example.py`
**Funcion:** Agente ligero con busqueda web integrada (DuckDuckGo)
**Como activar:** `source agents/venv/bin/activate && python agents/smolagents/example.py`
**Caso de uso MVP:** Investigacion automatica de precios, competencia, tendencias

---

## WHATSAPP INSTALADO

### 5. Baileys v7.0.0
**Ubicacion:** `whatsapp/baileys/index.js`
**Funcion:** Conecta WhatsApp via WebSocket, recibe y envia mensajes
**Como activar:** `cd whatsapp/baileys && node index.js` (muestra QR para escanear)
**Conecta con:** Cualquier agente Python via HTTP/WebSocket
**Caso de uso MVP:** Canal de entrada/salida de mensajes WhatsApp

### 6. Evolution API (completa)
**Ubicacion:** `whatsapp/evolution-api/`
**Funcion:** REST API completa para WhatsApp multi-numero con webhooks
**Integraciones nativas:** n8n, Dify, OpenAI, Chatwoot, Typebot, Flowise
**Como activar:** Requiere Docker (instalar Docker Desktop primero)
```bash
cd whatsapp/evolution-api
cp .env.example .env  # configurar credenciales
docker-compose up -d
```
**Caso de uso MVP:** Produccion multi-numero con dashboard y webhooks

---

## LIBRERIAS PYTHON DISPONIBLES (en venv)

| Libreria | Version | Para que sirve |
|---|---|---|
| `anthropic` | 0.104.1 | API de Claude directamente |
| `openai` | 2.38.0 | API de GPT-4/GPT-4o |
| `langchain` | 1.3.2 | Cadenas de prompts y herramientas |
| `langchain-anthropic` | 1.4.3 | LangChain con Claude |
| `langchain-openai` | 1.2.2 | LangChain con GPT |
| `crewai` | 1.14.5 | Equipos de agentes con roles |
| `crewai-tools` | 1.14.5 | Herramientas para CrewAI (web, PDF, etc.) |
| `langgraph` | 1.2.2 | Flujos de agentes con estados |
| `pyautogen` | 0.10.0 | AutoGen clasico |
| `autogen-agentchat` | 0.7.5 | AutoGen v2 moderno |
| `smolagents` | 1.25.0 | Agente ligero + busqueda web |
| `python-dotenv` | latest | Variables de entorno |
| `pydantic` | 2.x | Validacion de datos |

---

## PIPELINE MVP RECOMENDADO

```
[Cliente escribe por WhatsApp]
           ↓
    Baileys recibe mensaje
           ↓
    LangGraph clasifica:
    ┌──────┴──────┐
  VENTAS       SOPORTE
    ↓               ↓
  CrewAI        CrewAI
  (Vendedor)   (Soporte)
    ↓               ↓
 Claude API    Claude API
    ↓               ↓
    └──────┬──────┘
    Respuesta automatica
    via Baileys/WhatsApp
           ↓
    [Registro en base de datos]
```

---

## VARIABLES DE ENTORNO NECESARIAS

Crear `agents/.env` copiando `agents/.env.example`:
```
ANTHROPIC_API_KEY=sk-ant-...   # Requerido para Claude
OPENAI_API_KEY=sk-...          # Opcional para GPT
```

---

## COMO ARRANCAR PARA EL MVP

```bash
# 1. Activar entorno Python
cd /Users/diegoaraya/Desktop/co-so/agents
source venv/bin/activate

# 2. Copiar y configurar .env
cp .env.example .env
# editar .env con tus API keys

# 3. Arrancar bot WhatsApp
cd ../whatsapp/baileys
node index.js
# Escanear QR con tu WhatsApp

# 4. Arrancar el agente
cd ../agents
python langgraph/example.py  # o crewai/example.py
```

---

## STACK DEL PROYECTO co-so

- **Frontend:** Next.js 16, React 19, Tailwind CSS 4, shadcn/ui
- **Monorepo:** pnpm 11 + Turborepo
- **Agentes:** Python 3.12, CrewAI, LangGraph, AutoGen, SmolAgents
- **WhatsApp:** Baileys v7, Evolution API
- **AI:** Claude (Anthropic), GPT-4 (OpenAI)
- **Backend API:** Por implementar en `backend/api/`
- **Jobs:** Por implementar en `backend/jobs/`
