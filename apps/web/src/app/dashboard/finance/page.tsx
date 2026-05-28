"use client"

import { useEffect, useState } from "react"
import { DollarSign, AlertTriangle, CheckCircle, Clock, TrendingUp, TrendingDown, Users } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { apiFetch, isDotlyConnected } from "@/lib/api"

interface Invoice {
  id: string
  invoice_number?: string
  client_name?: string
  total?: number
  status?: string
  due_date?: string
  created_at?: string
}

interface Snapshot {
  business: { name: string; currency: string }
  finance: {
    total_revenue_paid: number
    pending_amount: number
    pending_invoices_count: number
    total_invoices: number
  }
  crm: { total_clients: number; total_leads: number }
  raw: { recent_invoices: Invoice[]; recent_clients: { id: string; name?: string }[] }
}

function fmt(n: number, currency = "USD") {
  return new Intl.NumberFormat("es-CR", { style: "currency", currency, maximumFractionDigits: 0 }).format(n)
}

function daysSince(dateStr?: string) {
  if (!dateStr) return 0
  return Math.floor((Date.now() - new Date(dateStr).getTime()) / 86400000)
}

export default function FinancePage() {
  const [snapshot, setSnapshot] = useState<Snapshot | null>(null)
  const [pending, setPending] = useState<Invoice[]>([])
  const [loading, setLoading] = useState(true)
  const connected = typeof window !== "undefined" && isDotlyConnected()

  useEffect(() => {
    if (!connected) { setLoading(false); return }
    Promise.all([
      apiFetch<Snapshot>("/dotly/snapshot"),
      apiFetch<Invoice[]>("/dotly/invoices/pending"),
    ])
      .then(([snap, inv]) => {
        setSnapshot(snap)
        setPending(Array.isArray(inv) ? inv : [])
      })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [connected])

  const currency = snapshot?.business?.currency || "USD"
  const revenue = snapshot?.finance.total_revenue_paid || 0
  const pendingAmt = snapshot?.finance.pending_amount || 0
  const pendingCount = snapshot?.finance.pending_invoices_count || pending.length

  const urgentInvoices = pending.filter((inv) => daysSince(inv.due_date || inv.created_at) > 7)

  return (
    <div className="px-4 py-6 space-y-5 max-w-md mx-auto">
      <div>
        <h1 className="text-xl font-bold text-white flex items-center gap-2">
          <DollarSign size={20} className="text-emerald-400" />
          CFO Dashboard
        </h1>
        <p className="text-slate-400 text-sm mt-0.5">
          {connected ? "Datos reales de dot-ly" : "Conecta dot-ly para ver datos reales"}
        </p>
      </div>

      {/* Alerts */}
      {!loading && urgentInvoices.length > 0 && (
        <div className="bg-amber-400/10 border border-amber-400/30 rounded-xl px-4 py-3 flex items-start gap-3">
          <AlertTriangle size={16} className="text-amber-400 shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-amber-300">{urgentInvoices.length} facturas vencidas</p>
            <p className="text-xs text-amber-400/70 mt-0.5">
              {urgentInvoices.slice(0, 2).map(inv =>
                `${inv.invoice_number || inv.id.slice(0, 8)} (${daysSince(inv.due_date || inv.created_at)} días)`
              ).join(" · ")}
            </p>
          </div>
        </div>
      )}

      {/* Key metrics */}
      <div className="grid grid-cols-2 gap-3">
        {[
          { label: "Ingresos pagados", value: loading ? null : fmt(revenue, currency), icon: TrendingUp, color: "emerald" },
          { label: "Por cobrar", value: loading ? null : fmt(pendingAmt, currency), icon: Clock, color: "amber" },
          { label: "Facturas pendientes", value: loading ? null : String(pendingCount), icon: AlertTriangle, color: "amber" },
          { label: "Clientes activos", value: loading ? null : String(snapshot?.crm.total_clients || 0), icon: Users, color: "blue" },
        ].map((m) => {
          const Icon = m.icon
          return (
            <Card key={m.label} className="bg-slate-900 border-slate-800">
              <CardContent className="p-4">
                {loading ? (
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-4 bg-slate-800" />
                    <Skeleton className="h-6 w-20 bg-slate-800" />
                    <Skeleton className="h-3 w-16 bg-slate-800" />
                  </div>
                ) : (
                  <>
                    <Icon size={16} className={`text-${m.color}-400 mb-2`} />
                    <p className="text-xl font-bold text-white">{m.value}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{m.label}</p>
                  </>
                )}
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Pending invoices */}
      <div>
        <h2 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
          <Clock size={14} className="text-amber-400" />
          Facturas por cobrar
        </h2>

        {loading ? (
          <div className="space-y-2">
            {[1, 2, 3].map(i => <Skeleton key={i} className="h-16 w-full bg-slate-900" />)}
          </div>
        ) : pending.length === 0 ? (
          <div className="bg-emerald-400/5 border border-emerald-400/20 rounded-xl px-4 py-6 text-center">
            <CheckCircle size={24} className="text-emerald-400 mx-auto mb-2" />
            <p className="text-sm text-slate-300">Sin facturas pendientes</p>
            <p className="text-xs text-slate-500 mt-0.5">Todo al día</p>
          </div>
        ) : (
          <div className="space-y-2">
            {pending.slice(0, 10).map((inv) => {
              const days = daysSince(inv.due_date || inv.created_at)
              const isUrgent = days > 7
              return (
                <div key={inv.id} className={`flex items-center justify-between bg-slate-900 border rounded-xl px-4 py-3 ${isUrgent ? "border-amber-400/30" : "border-slate-800"}`}>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-white truncate">
                      {inv.invoice_number || `FAC-${inv.id.slice(0, 6).toUpperCase()}`}
                    </p>
                    <p className="text-xs text-slate-500 truncate">
                      {inv.client_name || "Cliente"} · {days} días
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-sm font-semibold text-white">
                      {fmt(inv.total || 0, currency)}
                    </span>
                    {isUrgent && (
                      <Badge variant="outline" className="text-amber-400 border-amber-400/30 text-[10px] h-4">Urgente</Badge>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>

      {/* Top clients */}
      {snapshot?.raw?.recent_clients && snapshot.raw.recent_clients.length > 0 && (
        <div>
          <h2 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
            <Users size={14} className="text-blue-400" />
            Clientes recientes
          </h2>
          <div className="space-y-2">
            {snapshot.raw.recent_clients.slice(0, 5).map((client, i) => (
              <div key={client.id} className="flex items-center gap-3 bg-slate-900 border border-slate-800 rounded-xl px-4 py-3">
                <div className="w-7 h-7 rounded-full bg-indigo-600/20 flex items-center justify-center text-xs font-bold text-indigo-400 shrink-0">
                  {(client.name || "C").charAt(0).toUpperCase()}
                </div>
                <p className="text-sm text-slate-300 truncate">{client.name || `Cliente ${i + 1}`}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
