"use client"

import { useEffect, useState } from "react"
import { ArrowRight, Bot, Zap, DollarSign, TrendingUp, Users, AlertCircle } from "lucide-react"
import { Skeleton } from "@/components/ui/skeleton"
import Link from "next/link"
import { apiFetch, isDotlyConnected } from "@/lib/api"

interface Snapshot {
  business: { name: string; currency: string }
  finance: {
    total_revenue_paid: number
    pending_amount: number
    pending_invoices_count: number
    total_invoices: number
  }
  crm: { total_clients: number; total_leads: number }
}

function fmt(n: number, currency = "USD") {
  return new Intl.NumberFormat("es-CR", {
    style: "currency", currency, maximumFractionDigits: 0,
  }).format(n)
}

/* Brand Book Metric Card — solid fill, display number, trend pill */
function MetricCard({
  label, value, sub, variant, loading,
}: {
  label: string
  value: string
  sub: string
  variant: "violet" | "mint" | "amber" | "coral"
  loading?: boolean
}) {
  const fills = {
    violet: { bg: "#7C6BFF", color: "#fff",     pill: "rgba(255,255,255,.18)" },
    mint:   { bg: "#2BD9A6", color: "#00261B",  pill: "rgba(0,0,0,.14)" },
    amber:  { bg: "#F5B945", color: "#2B1F00",  pill: "rgba(0,0,0,.14)" },
    coral:  { bg: "#FF6B5B", color: "#fff",     pill: "rgba(255,255,255,.18)" },
  }
  const { bg, color, pill } = fills[variant]

  return (
    <div
      className="da-hover-lift rounded-[14px] p-5 flex flex-col justify-between"
      style={{ background: bg, color, minHeight: "148px" }}
    >
      {loading ? (
        <div className="space-y-3">
          <Skeleton className="h-3 w-20 opacity-40" style={{ background: "rgba(255,255,255,.2)" }} />
          <Skeleton className="h-8 w-24 opacity-40" style={{ background: "rgba(255,255,255,.2)" }} />
        </div>
      ) : (
        <>
          <p
            style={{
              fontFamily: "var(--da-font-mono)",
              fontSize: "10.5px",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              opacity: 0.85,
            }}
          >
            {label}
          </p>
          <div>
            <p
              style={{
                fontFamily: "var(--da-font-display)",
                fontWeight: 900,
                fontSize: "36px",
                letterSpacing: "-0.04em",
                lineHeight: 0.95,
                marginBottom: "10px",
              }}
            >
              {value}
            </p>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                fontFamily: "var(--da-font-mono)",
                fontSize: "11px",
                padding: "3px 8px",
                borderRadius: "9999px",
                background: pill,
              }}
            >
              {sub}
            </span>
          </div>
        </>
      )}
    </div>
  )
}

const AGENTS = [
  { name: "Estrategia Semanal", status: "Listo",      nextRun: "Lunes 8am",  dot: "#7C6BFF" },
  { name: "Content Pipeline",   status: "Listo",      nextRun: "Mañana 9am", dot: "#5CC4F5" },
  { name: "WhatsApp Bot",       status: "Activo 24/7",nextRun: "Continuo",   dot: "#2BD9A6", pulse: true },
  { name: "CFO Agent",          status: "Alerta",     nextRun: "Ver ahora",  dot: "#F5B945" },
]

const QUICK_LINKS = [
  { label: "CFO Dashboard",  href: "/dashboard/finance",   color: "#2BD9A6" },
  { label: "Sales Pipeline", href: "/dashboard/sales",     color: "#7C6BFF" },
  { label: "WhatsApp Hub",   href: "/dashboard/whatsapp",  color: "#5CC4F5" },
  { label: "Meeting Agent",  href: "/dashboard/meeting",   color: "#F5B945" },
]

export default function DashboardPage() {
  const [snapshot, setSnapshot] = useState<Snapshot | null>(null)
  const [loading, setLoading] = useState(true)
  const connected = typeof window !== "undefined" && isDotlyConnected()

  useEffect(() => {
    if (!connected) { setLoading(false); return }
    apiFetch<Snapshot>("/dotly/snapshot")
      .then(setSnapshot)
      .catch(() => setSnapshot(null))
      .finally(() => setLoading(false))
  }, [connected])

  const currency = snapshot?.business?.currency || "USD"

  return (
    <div className="px-4 py-6 space-y-7 max-w-md mx-auto">

      {/* Greeting */}
      <div>
        <h1
          className="text-xl font-black tracking-tight"
          style={{ fontFamily: "var(--da-font-display)", fontWeight: 900, letterSpacing: "-0.03em", color: "var(--da-text)" }}
        >
          {snapshot?.business?.name ? `Hola, ${snapshot.business.name}` : "Buenos días"}
        </h1>
        <p style={{ color: "var(--da-text-3)", fontSize: "13.5px", marginTop: "3px", fontFamily: "var(--da-font-ui)" }}>
          {connected ? "Datos reales de dot-ly activos." : "Conecta dot-ly en Configuración."}
        </p>
      </div>

      {/* dot-ly connect banner */}
      {!connected && (
        <div
          className="rounded-[14px] px-4 py-3 flex items-center justify-between"
          style={{ background: "rgba(124,107,255,.08)", border: "1px solid rgba(124,107,255,.25)" }}
        >
          <p style={{ color: "var(--da-text-2)", fontSize: "13.5px" }}>Conecta tu cuenta dot-ly</p>
          <Link href="/dashboard/settings">
            <span
              className="px-3 py-1.5 rounded-[8px] text-xs font-semibold"
              style={{ background: "var(--da-violet)", color: "#fff", fontFamily: "var(--da-font-ui)" }}
            >
              Conectar
            </span>
          </Link>
        </div>
      )}

      {/* ── Metric Cards — solid fills from Brand Book ── */}
      <div className="grid grid-cols-2 gap-3">
        <MetricCard
          label="Ingresos pagados"
          value={snapshot ? fmt(snapshot.finance.total_revenue_paid, currency) : "$0"}
          sub={`${snapshot?.finance.total_invoices ?? 0} facturas`}
          variant="violet"
          loading={loading}
        />
        <MetricCard
          label="Clientes activos"
          value={snapshot ? String(snapshot.crm.total_clients) : "34"}
          sub={`${snapshot?.crm.total_leads ?? 0} leads`}
          variant="mint"
          loading={loading}
        />
        <MetricCard
          label="Por cobrar"
          value={snapshot ? fmt(snapshot.finance.pending_amount, currency) : "$1,240"}
          sub={`${snapshot?.finance.pending_invoices_count ?? 0} pendientes`}
          variant="amber"
          loading={loading}
        />
        <MetricCard
          label="Pipeline ventas"
          value={snapshot ? String(snapshot.crm.total_leads) : "5"}
          sub="leads activos"
          variant="coral"
          loading={loading}
        />
      </div>

      {/* ── Active agents ── */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2
            className="text-sm font-semibold flex items-center gap-2"
            style={{ fontFamily: "var(--da-font-display)", fontWeight: 800, color: "var(--da-text)", letterSpacing: "-0.01em" }}
          >
            <Bot size={16} style={{ color: "var(--da-violet)" }} />
            Agentes activos
          </h2>
          <Link href="/dashboard/agents" className="flex items-center gap-1 text-xs" style={{ color: "var(--da-text-3)", fontFamily: "var(--da-font-mono)" }}>
            Ver todos <ArrowRight size={11} />
          </Link>
        </div>

        <div className="space-y-2">
          {AGENTS.map((a) => (
            <div
              key={a.name}
              className="flex items-center justify-between px-4 py-3 rounded-[14px]"
              style={{
                background: "var(--da-bg-card)",
                border: "1px solid var(--da-border)",
                transition: `background var(--da-fast) var(--da-ease-out)`,
              }}
            >
              <div className="flex items-center gap-3">
                <span
                  className={`w-2 h-2 rounded-full ${a.pulse ? "animate-pulse" : ""}`}
                  style={{ background: a.dot, flexShrink: 0 }}
                />
                <div>
                  <p style={{ fontSize: "13.5px", fontWeight: 500, color: "var(--da-text)", fontFamily: "var(--da-font-ui)" }}>
                    {a.name}
                  </p>
                  <p style={{ fontSize: "11px", color: "var(--da-text-4)", fontFamily: "var(--da-font-mono)", letterSpacing: "0.04em" }}>
                    {a.nextRun}
                  </p>
                </div>
              </div>
              <span
                className="px-2.5 py-1 rounded-full text-[10.5px]"
                style={{
                  fontFamily: "var(--da-font-mono)",
                  letterSpacing: "0.04em",
                  background: `${a.dot}18`,
                  color: a.dot,
                  border: `1px solid ${a.dot}35`,
                }}
              >
                {a.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* ── Quick links ── */}
      <div>
        <h2
          className="text-sm font-semibold mb-3 flex items-center gap-2"
          style={{ fontFamily: "var(--da-font-display)", fontWeight: 800, color: "var(--da-text)", letterSpacing: "-0.01em" }}
        >
          <Zap size={16} style={{ color: "var(--da-violet)" }} />
          Accesos rápidos
        </h2>
        <div className="grid grid-cols-2 gap-2">
          {QUICK_LINKS.map((link) => (
            <Link key={link.href} href={link.href}>
              <div
                className="flex items-center gap-2 px-4 py-3 rounded-[14px]"
                style={{
                  background: "var(--da-bg-card)",
                  border: "1px solid var(--da-border)",
                  transition: `border-color var(--da-fast) var(--da-ease-out)`,
                }}
                onMouseEnter={(e) => (e.currentTarget.style.borderColor = link.color + "50")}
                onMouseLeave={(e) => (e.currentTarget.style.borderColor = "var(--da-border)")}
              >
                <span className="w-2 h-2 rounded-full shrink-0" style={{ background: link.color }} />
                <span style={{ fontSize: "13px", color: "var(--da-text-2)", fontFamily: "var(--da-font-ui)" }}>
                  {link.label}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
