"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import {
  Search, TrendingUp, FileText, Users, DollarSign,
  MessageSquare, Zap, CheckCircle, Play, Square,
  RefreshCw, Target, BarChart2, Bot, Cpu,
} from "lucide-react"
import { Button } from "@/components/ui/button"

type AgentStatus = "idle" | "running" | "done"

interface AgentNode {
  id: string
  name: string
  icon: React.ElementType
  color: string
  status: AgentStatus
  currentMsg: string
}

interface LogEntry {
  ts: string
  agentName: string
  color: string
  msg: string
}

interface PipelineDef {
  id: string
  name: string
  desc: string
  color: string
  agents: Omit<AgentNode, "status" | "currentMsg">[]
  scripts: Record<string, { delay: number; msg: string }[]>
}

const PIPELINES: PipelineDef[] = [
  {
    id: "strategy",
    name: "Estrategia Semanal",
    desc: "Research → Competidores → Plan → Contenido",
    color: "#7C6BFF",
    agents: [
      { id: "market",     name: "Market Research",   icon: Search,    color: "#7C6BFF" },
      { id: "competitor", name: "Competitor Intel",   icon: Target,    color: "#5CC4F5" },
      { id: "strategy",   name: "Strategy Engine",   icon: TrendingUp, color: "#7C6BFF" },
      { id: "content",    name: "Content Planner",   icon: FileText,  color: "#2BD9A6" },
    ],
    scripts: {
      market: [
        { delay: 700,  msg: "Conectando a fuentes de datos LATAM..." },
        { delay: 1800, msg: "Analizando 127 artículos de tu sector esta semana..." },
        { delay: 3000, msg: "Detectadas 8 tendencias emergentes relevantes" },
        { delay: 4200, msg: "Oportunidad: demanda de automatización +34% en PYMES CR" },
        { delay: 5200, msg: "✓ Análisis completo — enviando a Competitor Intel" },
      ],
      competitor: [
        { delay: 500,  msg: "Recibiendo datos de mercado de Market Research..." },
        { delay: 1600, msg: "Monitoreando 4 competidores principales en LATAM..." },
        { delay: 2800, msg: "2 lanzamientos nuevos detectados esta semana" },
        { delay: 4000, msg: "Gap identificado: pricing premium sin competencia directa" },
        { delay: 5000, msg: "✓ Intel completo — enviando a Strategy Engine" },
      ],
      strategy: [
        { delay: 600,  msg: "Procesando tendencias + inteligencia competitiva..." },
        { delay: 1800, msg: "Calculando prioridades de alto impacto con GPT-4o..." },
        { delay: 3200, msg: "Foco semana: autoridad + 5 prospectos prioritarios" },
        { delay: 4600, msg: "Plan generado: 3 prioridades, 6 acciones concretas" },
        { delay: 5400, msg: "✓ Estrategia lista — enviando a Content Planner" },
      ],
      content: [
        { delay: 500,  msg: "Adaptando estrategia al calendario de contenido..." },
        { delay: 1800, msg: "Generando 6 posts: 2 LinkedIn, 2 Instagram, 2 TikTok..." },
        { delay: 3200, msg: "Asignando horarios óptimos de publicación por plataforma" },
        { delay: 4400, msg: "✓ Calendario semanal listo — disponible en Estrategia" },
      ],
    },
  },
  {
    id: "sales",
    name: "Pipeline de Ventas",
    desc: "Califica → Prospecta → Seguimiento → CRM",
    color: "#2BD9A6",
    agents: [
      { id: "qualifier", name: "Lead Qualifier",    icon: Users,        color: "#2BD9A6" },
      { id: "outreach",  name: "Email Outreach",    icon: MessageSquare, color: "#5CC4F5" },
      { id: "followup",  name: "Follow-up Agent",  icon: Zap,           color: "#F5B945" },
      { id: "crm",       name: "CRM Sync",         icon: BarChart2,     color: "#2BD9A6" },
    ],
    scripts: {
      qualifier: [
        { delay: 700,  msg: "Leyendo 12 leads nuevos de dot-ly CRM..." },
        { delay: 1800, msg: "Aplicando criterios ICP: industria, tamaño, urgencia..." },
        { delay: 3000, msg: "8 leads calificados (score > 70), 4 descartados" },
        { delay: 4200, msg: "Lead top: empresa retail, presupuesto confirmado, urgencia alta" },
        { delay: 5000, msg: "✓ Leads priorizados — enviando a Email Outreach" },
      ],
      outreach: [
        { delay: 500,  msg: "Recibiendo 8 leads calificados..." },
        { delay: 1600, msg: "Investigando contexto de cada empresa con web scraping..." },
        { delay: 3000, msg: "Personalizando emails con datos específicos de cada lead..." },
        { delay: 4400, msg: "8 emails redactados, líneas de asunto A/B testeadas" },
        { delay: 5200, msg: "✓ Emails listos — pasando a Follow-up Agent" },
      ],
      followup: [
        { delay: 500,  msg: "Configurando secuencias D+3, D+7, D+14..." },
        { delay: 1600, msg: "3 leads de semana pasada sin respuesta — alerta creada" },
        { delay: 2800, msg: "Mensajes de reactivación redactados con nuevo ángulo" },
        { delay: 4000, msg: "Secuencias activadas para todos los leads en pipeline" },
        { delay: 4800, msg: "✓ Seguimientos configurados — sincronizando con CRM" },
      ],
      crm: [
        { delay: 500,  msg: "Actualizando estados en dot-ly CRM..." },
        { delay: 1600, msg: "Registrando actividad de emails y seguimientos programados" },
        { delay: 2800, msg: "Pipeline: 8 en prospección, 3 urgentes, 2 en negociación" },
        { delay: 3800, msg: "✓ CRM sincronizado — ciclo de ventas completo" },
      ],
    },
  },
  {
    id: "finance",
    name: "Reporte CFO",
    desc: "Facturas → Gastos → Análisis → Reporte",
    color: "#F5B945",
    agents: [
      { id: "invoices",  name: "Invoice Collector",  icon: FileText,  color: "#F5B945" },
      { id: "expenses",  name: "Expense Analyzer",   icon: DollarSign, color: "#FF6B5B" },
      { id: "cfo",       name: "CFO Agent",          icon: BarChart2, color: "#F5B945" },
      { id: "report",    name: "Report Generator",   icon: Bot,       color: "#5CC4F5" },
    ],
    scripts: {
      invoices: [
        { delay: 700,  msg: "Conectando a Hacienda CR vía API dot-ly..." },
        { delay: 1800, msg: "Descargando facturas electrónicas del mes..." },
        { delay: 3000, msg: "47 facturas procesadas — 3 vencidas sin cobrar ($2,840)" },
        { delay: 4200, msg: "Flujo de caja neto mes: $12,400 positivo" },
        { delay: 5000, msg: "✓ Datos de facturas listos — enviando a Expense Analyzer" },
      ],
      expenses: [
        { delay: 500,  msg: "Clasificando gastos por categoría automáticamente..." },
        { delay: 1600, msg: "Servicios: 42% | Nómina: 35% | Operaciones: 23%" },
        { delay: 3000, msg: "Gasto atípico detectado: +18% en servicios vs mes anterior" },
        { delay: 4400, msg: "3 suscripciones no utilizadas identificadas ($340/mes)" },
        { delay: 5200, msg: "✓ Análisis de gastos completo — enviando a CFO Agent" },
      ],
      cfo: [
        { delay: 600,  msg: "Calculando métricas financieras clave del mes..." },
        { delay: 1800, msg: "Runway actual: 4.2 meses con gastos actuales" },
        { delay: 3200, msg: "Alerta: 3 facturas vencidas — riesgo de flujo de caja" },
        { delay: 4600, msg: "Proyección Q3: crecimiento 12% si se optimizan gastos" },
        { delay: 5400, msg: "✓ Análisis CFO completo — generando reporte ejecutivo" },
      ],
      report: [
        { delay: 500,  msg: "Compilando reporte ejecutivo con 8 insights clave..." },
        { delay: 1800, msg: "Generando visualizaciones de flujo de caja y tendencias..." },
        { delay: 3200, msg: "Recomendaciones priorizadas por impacto financiero" },
        { delay: 4200, msg: "✓ Reporte PDF enviado a tu email — ciclo CFO completo" },
      ],
    },
  },
  {
    id: "content",
    name: "Content Pipeline",
    desc: "ICP → Estrategia → Copies → Publicación",
    color: "#5CC4F5",
    agents: [
      { id: "icp",       name: "ICP Builder",       icon: Target,       color: "#5CC4F5" },
      { id: "strategist",name: "Content Strategist", icon: TrendingUp,  color: "#7C6BFF" },
      { id: "writer",    name: "Copywriter",         icon: FileText,    color: "#5CC4F5" },
      { id: "scheduler", name: "Caption & Schedule", icon: Cpu,         color: "#2BD9A6" },
    ],
    scripts: {
      icp: [
        { delay: 700,  msg: "Analizando tus mejores 20 clientes en dot-ly CRM..." },
        { delay: 1800, msg: "Identificando patrones: industria, tamaño, pain points..." },
        { delay: 3000, msg: "ICP definido: dueño PYME 35-50 años, sector servicios LATAM" },
        { delay: 4200, msg: "Temas de mayor resonancia: automatización, ahorro de tiempo" },
        { delay: 5000, msg: "✓ ICP actualizado — enviando a Content Strategist" },
      ],
      strategist: [
        { delay: 500,  msg: "Recibiendo perfil ICP + tendencias de mercado..." },
        { delay: 1600, msg: "Calculando mix de contenido óptimo por plataforma..." },
        { delay: 3000, msg: "Plan: 40% educativo, 30% casos de éxito, 30% producto" },
        { delay: 4400, msg: "6 pilares temáticos definidos para el mes" },
        { delay: 5200, msg: "✓ Estrategia de contenido lista — enviando a Copywriter" },
      ],
      writer: [
        { delay: 500,  msg: "Redactando 6 piezas de contenido con voz de marca..." },
        { delay: 1800, msg: "LinkedIn: 2 posts de autoridad con datos de tu sector" },
        { delay: 3200, msg: "Instagram: 2 carruseles educativos con hooks probados" },
        { delay: 4600, msg: "TikTok: 2 scripts virales con estructura hook-valor-CTA" },
        { delay: 5400, msg: "✓ 6 piezas redactadas — enviando a Caption & Schedule" },
      ],
      scheduler: [
        { delay: 500,  msg: "Generando captions y hashtags por plataforma..." },
        { delay: 1800, msg: "Calculando mejores horarios según tu audiencia..." },
        { delay: 3000, msg: "Martes 10am LinkedIn | Miércoles 7pm Instagram | Viernes 6pm TikTok" },
        { delay: 4000, msg: "✓ Contenido listo para publicar — calendario en Estrategia" },
      ],
    },
  },
]

function initNodes(pipeline: PipelineDef): AgentNode[] {
  return pipeline.agents.map(a => ({ ...a, status: "idle", currentMsg: "Esperando..." }))
}

function timestamp() {
  const d = new Date()
  return `${d.getHours().toString().padStart(2, "0")}:${d.getMinutes().toString().padStart(2, "0")}:${d.getSeconds().toString().padStart(2, "0")}`
}

/* ── Connector between nodes ── */
function Connector({ flowing, color, vertical }: { flowing: boolean; color: string; vertical?: boolean }) {
  return (
    <div className={`flex ${vertical ? "flex-col items-center py-1" : "items-center px-1"} shrink-0`}>
      <div
        className="relative overflow-hidden rounded-full"
        style={vertical
          ? { width: "2px", height: "40px", background: "var(--da-border)" }
          : { height: "2px", width: "40px", background: "var(--da-border)" }
        }
      >
        {flowing && (
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(${vertical ? "180deg" : "90deg"}, transparent, ${color}, transparent)`,
              animation: `${vertical ? "da-flow-v" : "da-flow-h"} 0.9s linear infinite`,
            }}
          />
        )}
      </div>
      <span style={{ color: "var(--da-border-strong)", fontSize: "8px", lineHeight: 1 }}>
        {vertical ? "▼" : "▶"}
      </span>
    </div>
  )
}

/* ── Agent Node Card ── */
function AgentCard({ agent, isActive }: { agent: AgentNode; isActive: boolean }) {
  const Icon = agent.icon
  const isRunning = agent.status === "running"
  const isDone = agent.status === "done"

  return (
    <div
      className="rounded-2xl p-5 flex flex-col gap-3 transition-all duration-300 flex-1"
      style={{
        background: "var(--da-bg-card)",
        border: `1.5px solid ${isRunning ? agent.color : isDone ? "#2BD9A6" : "var(--da-border)"}`,
        boxShadow: isRunning ? `0 0 24px ${agent.color}28` : "none",
        minWidth: "160px",
      }}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
          style={{
            background: isDone ? "rgba(43,217,166,.15)" : isRunning ? `${agent.color}18` : "var(--da-bg-elevated)",
            border: `1px solid ${isDone ? "#2BD9A640" : isRunning ? `${agent.color}40` : "var(--da-border)"}`,
          }}
        >
          {isDone
            ? <CheckCircle size={16} style={{ color: "#2BD9A6" }} />
            : <Icon size={16} style={{ color: isRunning ? agent.color : "var(--da-text-4)" }} />
          }
        </div>
        <span
          className="px-2 py-0.5 rounded-full text-[10px] shrink-0"
          style={{
            fontFamily: "var(--da-font-mono)",
            letterSpacing: "0.06em",
            background: isDone ? "rgba(43,217,166,.12)"
              : isRunning ? `${agent.color}15`
              : "var(--da-bg-elevated)",
            color: isDone ? "#2BD9A6"
              : isRunning ? agent.color
              : "var(--da-text-4)",
            border: `1px solid ${isDone ? "#2BD9A630" : isRunning ? `${agent.color}35` : "var(--da-border)"}`,
          }}
        >
          {isDone ? "DONE" : isRunning ? "RUNNING" : "IDLE"}
        </span>
      </div>

      {/* Name */}
      <div>
        <p
          style={{
            fontFamily: "var(--da-font-ui)",
            fontWeight: 600,
            fontSize: "13px",
            color: "var(--da-text)",
          }}
        >
          {agent.name}
        </p>
        <p
          style={{
            fontSize: "12px",
            color: isRunning ? "var(--da-text-2)" : "var(--da-text-4)",
            marginTop: "4px",
            lineHeight: 1.5,
            minHeight: "36px",
          }}
        >
          {agent.currentMsg}
        </p>
      </div>

      {/* Thinking dots */}
      {isRunning && (
        <div className="flex gap-1 items-center">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="w-1.5 h-1.5 rounded-full"
              style={{
                background: agent.color,
                animation: `da-bounce-dot 1.2s ease-in-out infinite`,
                animationDelay: `${i * 180}ms`,
              }}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default function PipelinePage() {
  const [pipeline, setPipeline] = useState(PIPELINES[0])
  const [nodes, setNodes] = useState<AgentNode[]>(() => initNodes(PIPELINES[0]))
  const [log, setLog] = useState<LogEntry[]>([])
  const [runState, setRunState] = useState<"idle" | "running" | "done">("idle")
  const [flowingConnector, setFlowingConnector] = useState(-1)
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])
  const logRef = useRef<HTMLDivElement>(null)

  const clearAll = useCallback(() => {
    timers.current.forEach(clearTimeout)
    timers.current = []
  }, [])

  const pushLog = useCallback((agentName: string, color: string, msg: string) => {
    setLog(prev => [...prev, { ts: timestamp(), agentName, color, msg }])
  }, [])

  function reset() {
    clearAll()
    setNodes(initNodes(pipeline))
    setLog([])
    setRunState("idle")
    setFlowingConnector(-1)
  }

  function runPipeline() {
    if (runState === "running") return
    clearAll()
    setNodes(initNodes(pipeline))
    setLog([])
    setFlowingConnector(-1)
    setRunState("running")

    let cursor = 0

    pipeline.agents.forEach((agent, idx) => {
      const stageStart = cursor
      const stageScripts = pipeline.scripts[agent.id] ?? []
      const stageDuration = Math.max(...stageScripts.map(s => s.delay), 0) + 900

      // Agent starts
      const t0 = setTimeout(() => {
        setFlowingConnector(-1)
        setNodes(prev => prev.map((n, i) =>
          i === idx ? { ...n, status: "running", currentMsg: "Iniciando..." } : n
        ))
        pushLog(agent.name, agent.color, "Iniciando proceso...")
      }, stageStart)
      timers.current.push(t0)

      // Agent messages
      stageScripts.forEach(({ delay, msg }) => {
        const t = setTimeout(() => {
          setNodes(prev => prev.map((n, i) => i === idx ? { ...n, currentMsg: msg } : n))
          pushLog(agent.name, agent.color, msg)
        }, stageStart + delay)
        timers.current.push(t)
      })

      // Agent done → connector flows
      const tDone = setTimeout(() => {
        setNodes(prev => prev.map((n, i) =>
          i === idx ? { ...n, status: "done", currentMsg: "Completado" } : n
        ))
        if (idx < pipeline.agents.length - 1) setFlowingConnector(idx)
      }, stageStart + stageDuration)
      timers.current.push(tDone)

      cursor += stageDuration + 500
    })

    // All done
    const tFinal = setTimeout(() => {
      setRunState("done")
      setFlowingConnector(-1)
      pushLog("Sistema", "#2BD9A6", "✓ Pipeline completado — todos los agentes terminaron")
    }, cursor + 200)
    timers.current.push(tFinal)
  }

  // Auto-scroll log
  useEffect(() => {
    if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight
  }, [log])

  // Reset when pipeline changes
  useEffect(() => {
    if (runState !== "running") {
      setNodes(initNodes(pipeline))
      setLog([])
      setRunState("idle")
      setFlowingConnector(-1)
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pipeline])

  useEffect(() => () => clearAll(), [clearAll])

  return (
    <div
      className="flex flex-col h-full"
      style={{ color: "var(--da-text)", minHeight: "calc(100vh - 56px)" }}
    >
      {/* ── Header ── */}
      <div
        className="px-4 sm:px-6 py-4 border-b flex flex-wrap items-center justify-between gap-3"
        style={{ borderColor: "var(--da-border)" }}
      >
        <div>
          <h1
            style={{
              fontFamily: "var(--da-font-display)",
              fontWeight: 900,
              fontSize: "1.25rem",
              letterSpacing: "-0.02em",
            }}
          >
            Orchestrator
          </h1>
          <p style={{ color: "var(--da-text-3)", fontSize: "13px", marginTop: "2px" }}>
            Ejecuta pipelines de agentes en secuencia y monitorea la comunicación en vivo
          </p>
        </div>

        <div className="flex items-center gap-2">
          {runState === "running" && (
            <Button
              size="sm"
              variant="ghost"
              onClick={() => { clearAll(); setRunState("idle") }}
              style={{ color: "var(--da-coral)", border: "1px solid rgba(255,107,91,.25)" }}
            >
              <Square size={12} className="mr-1.5" /> Detener
            </Button>
          )}
          {runState === "done" ? (
            <Button size="sm" onClick={reset} className="text-white"
              style={{ background: "var(--da-mint)", color: "#00261B" }}>
              <RefreshCw size={12} className="mr-1.5" /> Nuevo run
            </Button>
          ) : (
            <Button
              size="sm"
              onClick={runPipeline}
              disabled={runState === "running"}
              className="text-white"
              style={{ background: pipeline.color }}
            >
              {runState === "running" ? (
                <>
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse mr-2" />
                  Ejecutando...
                </>
              ) : (
                <><Play size={12} className="mr-1.5" /> Ejecutar pipeline</>
              )}
            </Button>
          )}
        </div>
      </div>

      {/* ── Pipeline selector ── */}
      <div
        className="px-4 sm:px-6 py-2.5 border-b flex gap-2 overflow-x-auto no-scrollbar"
        style={{ borderColor: "var(--da-border)", background: "var(--da-bg-elevated)" }}
      >
        {PIPELINES.map(p => (
          <button
            key={p.id}
            onClick={() => { if (runState !== "running") setPipeline(p) }}
            className="shrink-0 px-3 py-1.5 rounded-full text-xs font-medium transition-all"
            style={
              pipeline.id === p.id
                ? { background: `${p.color}20`, color: p.color, border: `1px solid ${p.color}50`, fontFamily: "var(--da-font-mono)", letterSpacing: "0.04em" }
                : { background: "var(--da-bg-card)", color: "var(--da-text-3)", border: "1px solid var(--da-border)", fontFamily: "var(--da-font-mono)", letterSpacing: "0.04em" }
            }
          >
            {p.name}
          </button>
        ))}
      </div>

      {/* ── Body: Canvas + Log ── */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">

        {/* Canvas */}
        <div className="flex-1 p-4 sm:p-6 overflow-auto">
          <p
            className="mb-4 text-xs"
            style={{
              fontFamily: "var(--da-font-mono)",
              color: "var(--da-text-4)",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            {pipeline.desc}
          </p>

          {/* Agent nodes — horizontal on lg, vertical on mobile */}
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-0">
            {nodes.map((node, idx) => (
              <div
                key={node.id}
                className="flex flex-col lg:flex-row items-center flex-1 min-w-0"
              >
                <AgentCard agent={node} isActive={node.status === "running"} />
                {idx < nodes.length - 1 && (
                  <Connector
                    flowing={flowingConnector === idx}
                    color={pipeline.color}
                    vertical={false}
                  />
                )}
              </div>
            ))}
          </div>

          {/* Pipeline done banner */}
          {runState === "done" && (
            <div
              className="mt-6 rounded-2xl px-5 py-4 flex items-center gap-3"
              style={{
                background: "rgba(43,217,166,.08)",
                border: "1px solid rgba(43,217,166,.3)",
              }}
            >
              <CheckCircle size={18} style={{ color: "#2BD9A6", flexShrink: 0 }} />
              <div>
                <p style={{ fontWeight: 600, color: "#2BD9A6", fontSize: "14px" }}>Pipeline completado</p>
                <p style={{ color: "var(--da-text-3)", fontSize: "12px", marginTop: "2px" }}>
                  {pipeline.agents.length} agentes ejecutados en secuencia · Revisa los resultados en las secciones correspondientes
                </p>
              </div>
            </div>
          )}

          {/* Legend */}
          <div className="mt-6 flex flex-wrap gap-4">
            {[
              { color: "var(--da-border-strong)", label: "Idle — esperando su turno" },
              { color: pipeline.color, label: "Running — procesando datos" },
              { color: "#2BD9A6", label: "Done — completado" },
            ].map(l => (
              <div key={l.label} className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full" style={{ background: l.color }} />
                <span style={{ fontSize: "11px", color: "var(--da-text-4)", fontFamily: "var(--da-font-mono)" }}>
                  {l.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Activity Log */}
        <div
          className="lg:w-80 xl:w-96 border-t lg:border-t-0 lg:border-l flex flex-col"
          style={{ borderColor: "var(--da-border)", background: "var(--da-bg-elevated)" }}
        >
          <div
            className="px-4 py-3 border-b flex items-center gap-2 shrink-0"
            style={{ borderColor: "var(--da-border)" }}
          >
            <span
              style={{
                fontFamily: "var(--da-font-mono)",
                fontSize: "11px",
                letterSpacing: "0.1em",
                color: "var(--da-text-3)",
                textTransform: "uppercase",
              }}
            >
              Actividad en vivo
            </span>
            {runState === "running" && (
              <span
                className="w-1.5 h-1.5 rounded-full animate-pulse ml-auto"
                style={{ background: "#2BD9A6" }}
              />
            )}
            {log.length > 0 && (
              <span
                className={runState === "running" ? "" : "ml-auto"}
                style={{
                  fontFamily: "var(--da-font-mono)",
                  fontSize: "10px",
                  color: "var(--da-text-4)",
                  letterSpacing: "0.04em",
                }}
              >
                {log.length} eventos
              </span>
            )}
          </div>

          <div
            ref={logRef}
            className="flex-1 overflow-y-auto p-4 space-y-3 no-scrollbar"
            style={{ maxHeight: "calc(100vh - 300px)" }}
          >
            {log.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full py-12 gap-3">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ background: "var(--da-bg-card)", border: "1px solid var(--da-border)" }}
                >
                  <Cpu size={18} style={{ color: "var(--da-text-4)" }} />
                </div>
                <p style={{ color: "var(--da-text-4)", fontSize: "12px", textAlign: "center" }}>
                  Ejecuta un pipeline para ver la comunicación entre agentes en tiempo real
                </p>
              </div>
            ) : (
              log.map((entry, i) => (
                <div key={i} className="flex gap-3">
                  <span
                    style={{
                      fontFamily: "var(--da-font-mono)",
                      fontSize: "10px",
                      color: "var(--da-text-4)",
                      flexShrink: 0,
                      marginTop: "2px",
                    }}
                  >
                    {entry.ts}
                  </span>
                  <div className="min-w-0">
                    <span
                      style={{
                        fontFamily: "var(--da-font-mono)",
                        fontSize: "10px",
                        color: entry.color,
                        fontWeight: 600,
                        letterSpacing: "0.04em",
                        display: "block",
                        marginBottom: "2px",
                      }}
                    >
                      {entry.agentName.toUpperCase()}
                    </span>
                    <p style={{ fontSize: "12px", color: "var(--da-text-2)", lineHeight: 1.5 }}>
                      {entry.msg}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
