"use client"

import { useEffect, useState } from "react"
import { Bot, Play, Clock, CheckCircle, AlertCircle, Zap, Search, BarChart2, Users, DollarSign, MessageSquare, Settings } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { apiFetch } from "@/lib/api"

type Category = "all" | "research" | "content" | "sales" | "finance" | "operations" | "whatsapp"

interface AgentDef {
  id: string
  name: string
  description: string
  category: Exclude<Category, "all">
  status: "idle" | "running" | "active" | "alert"
  lastRun?: string
  nextRun?: string
}

const ALL_AGENTS: AgentDef[] = [
  // Research
  { id: "weekly-strategy", name: "Estrategia Semanal", description: "Genera plan de acción semanal con foco en crecimiento", category: "research", status: "idle", nextRun: "Lunes 8am" },
  { id: "market-research", name: "Market Research", description: "Analiza tendencias y oportunidades de tu mercado", category: "research", status: "idle" },
  { id: "competitor-analysis", name: "Análisis Competitivo", description: "Monitorea y reporta movimientos de competidores", category: "research", status: "idle" },
  { id: "icp-builder", name: "ICP Builder", description: "Construye el perfil ideal de cliente con tus datos reales", category: "research", status: "idle" },
  { id: "industry-scout", name: "Industry Scout", description: "Busca noticias y cambios relevantes del sector", category: "research", status: "idle" },
  // Content
  { id: "content-strategist", name: "Content Strategist", description: "Crea plan de contenido para LinkedIn, Instagram, TikTok", category: "content", status: "idle", nextRun: "Mañana 9am" },
  { id: "copywriter", name: "Copywriter", description: "Redacta posts, emails y páginas de venta con IA", category: "content", status: "idle" },
  { id: "seo-agent", name: "SEO Agent", description: "Optimiza contenido para búsquedas de Google", category: "content", status: "idle" },
  { id: "video-script", name: "Video Script", description: "Genera guiones para Reels y TikToks", category: "content", status: "idle" },
  { id: "caption-agent", name: "Caption Agent", description: "Captions y hashtags para cada red social", category: "content", status: "idle" },
  // Sales
  { id: "email-outreach", name: "Email Outreach", description: "Redacta emails de prospección personalizados", category: "sales", status: "idle" },
  { id: "lead-qualifier", name: "Lead Qualifier", description: "Califica leads de dot-ly con score automático", category: "sales", status: "idle" },
  { id: "proposal-agent", name: "Proposal Agent", description: "Genera propuestas comerciales desde plantilla", category: "sales", status: "idle" },
  { id: "followup-agent", name: "Follow-up Agent", description: "Secuencias de seguimiento automático para prospectos", category: "sales", status: "idle" },
  { id: "crm-sync", name: "CRM Sync", description: "Sincroniza y limpia datos de clientes en dot-ly", category: "sales", status: "idle" },
  // Finance
  { id: "cfo-agent", name: "CFO Agent", description: "Analiza flujo de caja y genera alertas financieras", category: "finance", status: "alert", lastRun: "Hoy" },
  { id: "invoice-collector", name: "Invoice Collector", description: "Detecta facturas vencidas y redacta cobros", category: "finance", status: "idle" },
  { id: "expense-analyzer", name: "Expense Analyzer", description: "Categoriza y analiza gastos del mes", category: "finance", status: "idle" },
  { id: "payroll-agent", name: "Payroll Agent", description: "Revisa y resume corridas de planilla", category: "finance", status: "idle" },
  // Operations
  { id: "meeting-agent", name: "Meeting Agent", description: "Transcribe y convierte reuniones en action items", category: "operations", status: "idle", lastRun: "Ayer" },
  { id: "inventory-agent", name: "Inventory Agent", description: "Alerta stock bajo y sugiere reabastecimiento", category: "operations", status: "idle" },
  { id: "appointment-agent", name: "Appointment Agent", description: "Gestiona y confirma citas de la agenda", category: "operations", status: "idle" },
  { id: "report-agent", name: "Report Agent", description: "Genera reportes ejecutivos semanales en PDF", category: "operations", status: "idle" },
  // WhatsApp
  { id: "whatsapp-bot", name: "WhatsApp Bot", description: "Co-piloto IA que responde mensajes 24/7 por WhatsApp", category: "whatsapp", status: "active", lastRun: "Continuo" },
  { id: "whatsapp-broadcast", name: "WhatsApp Broadcast", description: "Envía campañas segmentadas a clientes por WhatsApp", category: "whatsapp", status: "idle" },
]

const CATEGORY_LABELS: Record<Category, string> = {
  all: "Todos",
  research: "Research",
  content: "Contenido",
  sales: "Ventas",
  finance: "Finanzas",
  operations: "Ops",
  whatsapp: "WhatsApp",
}

const CATEGORY_ICONS: Record<Exclude<Category, "all">, React.ElementType> = {
  research: Search,
  content: Zap,
  sales: Users,
  finance: DollarSign,
  operations: Settings,
  whatsapp: MessageSquare,
}

const STATUS_CONFIG = {
  idle: { label: "Listo", color: "text-slate-400 border-slate-700" },
  running: { label: "Ejecutando", color: "text-blue-400 border-blue-400/30" },
  active: { label: "Activo 24/7", color: "text-emerald-400 border-emerald-400/30" },
  alert: { label: "Alerta", color: "text-amber-400 border-amber-400/30" },
}

export default function AgentsPage() {
  const [filter, setFilter] = useState<Category>("all")
  const [running, setRunning] = useState<string[]>([])
  const [apiAgents, setApiAgents] = useState<Record<string, string>>({})

  useEffect(() => {
    apiFetch<{ agents: { id: string; status: string }[] }>("/agents/list")
      .then(({ agents }) => {
        const map: Record<string, string> = {}
        agents.forEach((a) => { map[a.id] = a.status })
        setApiAgents(map)
      })
      .catch(() => {})
  }, [])

  const visible = ALL_AGENTS.filter((a) => filter === "all" || a.category === filter)

  async function runAgent(id: string) {
    setRunning((prev) => [...prev, id])
    await new Promise((r) => setTimeout(r, 2500))
    setRunning((prev) => prev.filter((x) => x !== id))
  }

  const cats: Category[] = ["all", "research", "content", "sales", "finance", "operations", "whatsapp"]

  return (
    <div className="px-4 py-6 space-y-5 max-w-md mx-auto">
      <div>
        <h1 className="text-xl font-bold text-white flex items-center gap-2">
          <Bot size={20} className="text-indigo-400" />
          Centro de Agentes
        </h1>
        <p className="text-slate-400 text-sm mt-0.5">{ALL_AGENTS.length} agentes disponibles</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-2">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 text-center">
          <p className="text-lg font-bold text-emerald-400">{ALL_AGENTS.filter(a => a.status === "active").length}</p>
          <p className="text-xs text-slate-500">Activos</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 text-center">
          <p className="text-lg font-bold text-amber-400">{ALL_AGENTS.filter(a => a.status === "alert").length}</p>
          <p className="text-xs text-slate-500">Alertas</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 text-center">
          <p className="text-lg font-bold text-indigo-400">{ALL_AGENTS.length}</p>
          <p className="text-xs text-slate-500">Total</p>
        </div>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">
        {cats.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
              filter === cat
                ? "bg-indigo-600 text-white"
                : "bg-slate-900 text-slate-400 border border-slate-800 hover:text-white"
            }`}
          >
            {CATEGORY_LABELS[cat]}
          </button>
        ))}
      </div>

      {/* Agents list */}
      <div className="space-y-2">
        {visible.map((agent) => {
          const isRunning = running.includes(agent.id) || apiAgents[agent.id] === "running"
          const status = isRunning ? "running" : (agent.status === "active" ? "active" : agent.status === "alert" ? "alert" : "idle")
          const { label, color } = STATUS_CONFIG[status as keyof typeof STATUS_CONFIG]
          const CatIcon = CATEGORY_ICONS[agent.category]

          return (
            <Card key={agent.id} className="bg-slate-900 border-slate-800">
              <CardContent className="p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3 min-w-0">
                    <div className="w-8 h-8 rounded-lg bg-indigo-600/10 flex items-center justify-center shrink-0">
                      <CatIcon size={14} className="text-indigo-400" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="text-sm font-medium text-white">{agent.name}</p>
                        <Badge variant="outline" className={`text-[10px] h-4 ${color}`}>{label}</Badge>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{agent.description}</p>
                      {(agent.lastRun || agent.nextRun) && (
                        <div className="flex items-center gap-3 mt-1.5">
                          {agent.lastRun && (
                            <span className="text-[10px] text-slate-600 flex items-center gap-1">
                              <CheckCircle size={10} /> {agent.lastRun}
                            </span>
                          )}
                          {agent.nextRun && (
                            <span className="text-[10px] text-slate-600 flex items-center gap-1">
                              <Clock size={10} /> {agent.nextRun}
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                  <Button
                    size="sm"
                    disabled={isRunning || status === "active"}
                    onClick={() => runAgent(agent.id)}
                    className="shrink-0 h-7 px-2 bg-indigo-600/20 hover:bg-indigo-600 text-indigo-400 hover:text-white border border-indigo-600/30 text-xs"
                  >
                    {isRunning ? (
                      <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" /> Corriendo</span>
                    ) : status === "active" ? (
                      <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" /> Live</span>
                    ) : (
                      <span className="flex items-center gap-1"><Play size={10} /> Ejecutar</span>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
