"use client"

import { useEffect, useState } from "react"
import { Users, TrendingUp, Mail, Circle, ArrowRight } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { apiFetch, isDotlyConnected } from "@/lib/api"

interface Lead {
  id: string
  name?: string
  email?: string
  phone?: string
  stage?: string
  source?: string
  created_at?: string
  notes?: string
}

interface Client {
  id: string
  name?: string
  email?: string
  created_at?: string
}

const STAGE_CONFIG: Record<string, { label: string; color: string }> = {
  new:        { label: "Nuevo",       color: "text-blue-400 border-blue-400/30" },
  contacted:  { label: "Contactado",  color: "text-violet-400 border-violet-400/30" },
  qualified:  { label: "Calificado",  color: "text-amber-400 border-amber-400/30" },
  proposal:   { label: "Propuesta",   color: "text-orange-400 border-orange-400/30" },
  won:        { label: "Ganado",      color: "text-emerald-400 border-emerald-400/30" },
  lost:       { label: "Perdido",     color: "text-red-400 border-red-400/30" },
}

function stageOf(lead: Lead) {
  return lead.stage || "new"
}

function timeSince(dateStr?: string) {
  if (!dateStr) return ""
  const d = Math.floor((Date.now() - new Date(dateStr).getTime()) / 86400000)
  if (d === 0) return "Hoy"
  if (d === 1) return "Ayer"
  return `Hace ${d} días`
}

export default function SalesPage() {
  const [leads, setLeads] = useState<Lead[]>([])
  const [clients, setClients] = useState<Client[]>([])
  const [loading, setLoading] = useState(true)
  const [generating, setGenerating] = useState<string | null>(null)
  const [emailResult, setEmailResult] = useState<Record<string, string>>({})
  const connected = typeof window !== "undefined" && isDotlyConnected()

  useEffect(() => {
    if (!connected) { setLoading(false); return }
    Promise.all([
      apiFetch<Lead[]>("/dotly/clients").catch(() => [] as Lead[]),
    ])
      .finally(() => setLoading(false))

    // leads come from snapshot
    apiFetch<{ crm: unknown; raw: unknown }>("/dotly/snapshot")
      .then((snap) => {
        const raw = (snap as { raw?: { recent_clients?: Client[] } }).raw
        setClients(raw?.recent_clients || [])
      })
      .catch(() => {})
  }, [connected])

  async function generateEmail(lead: Lead) {
    setGenerating(lead.id)
    try {
      const result = await apiFetch<{ email: string }>("/agents/meeting/followup-email", {
        method: "POST",
        body: JSON.stringify({
          meetingSummary: { title: `Prospecto: ${lead.name}`, summary: lead.notes || "Primer contacto", keyDecisions: [], actionItems: [] },
          recipient: lead.name || "Prospecto",
          senderName: "Diego",
        }),
      })
      setEmailResult((prev) => ({ ...prev, [lead.id]: result.email }))
    } catch {
      setEmailResult((prev) => ({ ...prev, [lead.id]: "Error generando email. Intenta de nuevo." }))
    } finally {
      setGenerating(null)
    }
  }

  const mockLeads: Lead[] = [
    { id: "1", name: "María Rodríguez", email: "maria@empresa.com", stage: "qualified", source: "LinkedIn", created_at: new Date(Date.now() - 3 * 86400000).toISOString(), notes: "Interesada en automatización de ventas" },
    { id: "2", name: "Carlos Méndez", email: "carlos@negocio.com", stage: "proposal", source: "Referido", created_at: new Date(Date.now() - 7 * 86400000).toISOString(), notes: "Pidió propuesta formal" },
    { id: "3", name: "Ana García", email: "ana@startup.io", stage: "contacted", source: "Web", created_at: new Date(Date.now() - 1 * 86400000).toISOString() },
    { id: "4", name: "Luis Torres", email: "luis@corp.com", stage: "new", source: "WhatsApp", created_at: new Date().toISOString() },
  ]

  const displayLeads = leads.length > 0 ? leads : mockLeads
  const stageGroups = ["new", "contacted", "qualified", "proposal", "won"]

  return (
    <div className="px-4 py-6 space-y-5 max-w-md mx-auto">
      <div>
        <h1 className="text-xl font-bold text-white flex items-center gap-2">
          <Users size={20} className="text-blue-400" />
          Sales Pipeline
        </h1>
        <p className="text-slate-400 text-sm mt-0.5">
          {connected ? "Leads de dot-ly" : "Datos de ejemplo — conecta dot-ly"}
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-2">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 text-center">
          <p className="text-lg font-bold text-white">{displayLeads.length}</p>
          <p className="text-xs text-slate-500">Total leads</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 text-center">
          <p className="text-lg font-bold text-amber-400">{displayLeads.filter(l => l.stage === "proposal").length}</p>
          <p className="text-xs text-slate-500">En propuesta</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 text-center">
          <p className="text-lg font-bold text-emerald-400">{displayLeads.filter(l => l.stage === "won").length}</p>
          <p className="text-xs text-slate-500">Ganados</p>
        </div>
      </div>

      {/* Pipeline */}
      <div>
        <h2 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
          <TrendingUp size={14} className="text-indigo-400" />
          Pipeline por etapa
        </h2>
        <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar mb-3">
          {stageGroups.map((stage) => {
            const count = displayLeads.filter(l => stageOf(l) === stage).length
            const { label, color } = STAGE_CONFIG[stage] || { label: stage, color: "text-slate-400 border-slate-700" }
            return (
              <div key={stage} className="shrink-0 bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-center min-w-[70px]">
                <p className={`text-lg font-bold ${color.split(" ")[0]}`}>{count}</p>
                <p className="text-[10px] text-slate-500">{label}</p>
              </div>
            )
          })}
        </div>
      </div>

      {/* Leads list */}
      <div>
        <h2 className="text-sm font-semibold text-white mb-3">Leads activos</h2>
        {loading ? (
          <div className="space-y-2">
            {[1, 2, 3].map(i => <Skeleton key={i} className="h-20 w-full bg-slate-900" />)}
          </div>
        ) : (
          <div className="space-y-3">
            {displayLeads.filter(l => l.stage !== "lost").map((lead) => {
              const stage = stageOf(lead)
              const { label, color } = STAGE_CONFIG[stage] || { label: stage, color: "text-slate-400 border-slate-700" }
              return (
                <Card key={lead.id} className="bg-slate-900 border-slate-800">
                  <CardContent className="p-4 space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-full bg-indigo-600/20 flex items-center justify-center text-xs font-bold text-indigo-400 shrink-0">
                            {(lead.name || "?").charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <p className="text-sm font-medium text-white">{lead.name || "Sin nombre"}</p>
                            <p className="text-xs text-slate-500">{lead.source || "Directo"} · {timeSince(lead.created_at)}</p>
                          </div>
                        </div>
                        {lead.notes && (
                          <p className="text-xs text-slate-400 mt-1.5 ml-9">{lead.notes}</p>
                        )}
                      </div>
                      <Badge variant="outline" className={`text-[10px] shrink-0 ${color}`}>{label}</Badge>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        size="sm"
                        variant="ghost"
                        disabled={generating === lead.id}
                        onClick={() => generateEmail(lead)}
                        className="h-7 px-3 text-xs text-indigo-400 hover:text-white hover:bg-indigo-600/20 border border-indigo-600/30"
                      >
                        <Mail size={10} className="mr-1" />
                        {generating === lead.id ? "Generando..." : "Generar email"}
                      </Button>
                      {lead.email && (
                        <a href={`mailto:${lead.email}`} className="text-xs text-slate-500 hover:text-slate-300 flex items-center gap-1">
                          {lead.email} <ArrowRight size={10} />
                        </a>
                      )}
                    </div>
                    {emailResult[lead.id] && (
                      <div className="bg-slate-800 rounded-xl p-3 mt-1">
                        <p className="text-xs text-slate-300 whitespace-pre-wrap leading-relaxed">{emailResult[lead.id]}</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              )
            })}
          </div>
        )}
      </div>

      {/* Recent clients */}
      {clients.length > 0 && (
        <div>
          <h2 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
            <Circle size={14} className="text-emerald-400" />
            Clientes recientes
          </h2>
          <div className="space-y-2">
            {clients.slice(0, 5).map((c) => (
              <div key={c.id} className="flex items-center gap-3 bg-slate-900 border border-slate-800 rounded-xl px-4 py-3">
                <div className="w-7 h-7 rounded-full bg-emerald-400/10 flex items-center justify-center text-xs font-bold text-emerald-400">
                  {(c.name || "C").charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="text-sm text-white">{c.name || "Cliente"}</p>
                  {c.email && <p className="text-xs text-slate-500">{c.email}</p>}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
