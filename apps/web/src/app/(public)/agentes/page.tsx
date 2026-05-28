import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Agentes — dotly agents",
  description: "25+ agentes IA especializados conectados a tu cuenta dot-ly.",
}

const categories = [
  {
    id: "strategy",
    name: "Estrategia & Research",
    color: "indigo",
    description: "Investigación de mercado, análisis competitivo y planificación semanal automática.",
    agents: [
      { name: "ICP Builder", desc: "Define tu cliente ideal con datos reales de tu CRM de dot-ly. Analiza quiénes son tus mejores clientes y crea perfiles detallados.", badge: "CRM" },
      { name: "Market Research", desc: "Tendencias semanales de tu industria en LATAM. Oportunidades de mercado y cambios de comportamiento del consumidor.", badge: "Semanal" },
      { name: "Competitor Intel", desc: "Monitoreo continuo de la competencia. Detecta movimientos y encuentra gaps para diferenciarte.", badge: "Continuo" },
      { name: "Weekly Strategy Engine", desc: "Genera el plan de acción completo cada lunes — prioridades, contenido, metas y métricas para la semana.", badge: "Lunes 8am" },
      { name: "Trend Scanner", desc: "Identifica tendencias emergentes en tu sector antes de que se masifiquen.", badge: "Diario" },
      { name: "Value Prop Refiner", desc: "Afina tu propuesta de valor con base en lo que más le importa a tu ICP actual.", badge: "On-demand" },
    ],
  },
  {
    id: "content",
    name: "Contenido & Marketing",
    color: "violet",
    description: "De la estrategia al post publicado — automatizado y en piloto automático.",
    agents: [
      { name: "Content Strategist", desc: "Plan de contenido semanal basado en tendencias, ICP y datos reales de tu negocio.", badge: "Semanal" },
      { name: "LinkedIn Writer", desc: "Posts de alto engagement que te posicionan como autoridad en tu industria.", badge: "LinkedIn" },
      { name: "Instagram Creator", desc: "Captions, carruseles y reels adaptados a tu voz y audiencia.", badge: "Instagram" },
      { name: "TikTok Scripter", desc: "Scripts virales con estructura de hook + valor + CTA para tu industria.", badge: "TikTok" },
      { name: "Video Creator", desc: "Scripts listos para Higgsfield AI — genera video profesional sin cámara ni equipo.", badge: "Higgsfield" },
      { name: "Ad Copy Generator", desc: "Copies para campañas Meta y Google optimizados para conversión.", badge: "Ads" },
      { name: "Email Sequences", desc: "Secuencias de nurturing automatizadas para cada etapa del funnel.", badge: "Email" },
      { name: "SEO Planner", desc: "Estrategia de contenido SEO basada en lo que busca tu ICP.", badge: "SEO" },
    ],
  },
  {
    id: "sales",
    name: "Ventas & CRM",
    color: "emerald",
    description: "Pipeline siempre activo — nunca más el ciclo de feast and famine.",
    agents: [
      { name: "Lead Qualifier", desc: "Califica automáticamente los leads de dot-ly y los prioriza por probabilidad de cierre.", badge: "dot-ly CRM" },
      { name: "Email Outreach", desc: "Emails personalizados para agendar reuniones — con contexto real del prospecto.", badge: "Outreach" },
      { name: "Follow-up Agent", desc: "Seguimiento automático hasta que el lead responde o se descalifica.", badge: "Automático" },
      { name: "Sales Script", desc: "Guiones de venta adaptados a tu producto, ICP y objeciones comunes.", badge: "On-demand" },
      { name: "Proposal Generator", desc: "Propuestas comerciales personalizadas en minutos usando datos del cliente.", badge: "On-demand" },
    ],
  },
  {
    id: "finance",
    name: "Finanzas (CFO Agent)",
    color: "amber",
    description: "Visibilidad financiera real sin necesitar un contador de tiempo completo.",
    agents: [
      { name: "CFO Agent", desc: "Dashboard de flujo de caja en tiempo real calculado desde tus facturas reales de dot-ly.", badge: "dot-ly FE" },
      { name: "Invoice Tracker", desc: "Alerta automática cuando una factura lleva más de X días sin cobrar. Genera el email de cobro.", badge: "Alertas" },
      { name: "Tax Advisor", desc: "Resumen de obligaciones con Hacienda, gastos deducibles y próximas fechas.", badge: "Hacienda" },
      { name: "Revenue Forecast", desc: "Proyecciones de ingresos basadas en tu historial real de ventas y estacionalidad.", badge: "Predictivo" },
      { name: "Expense Analyzer", desc: "Clasifica y analiza tus gastos de dot-ly para encontrar dónde optimizar.", badge: "dot-ly" },
    ],
  },
  {
    id: "ops",
    name: "Operaciones",
    color: "blue",
    description: "Los procesos que consumen tiempo, automatizados.",
    agents: [
      { name: "Meeting Agent", desc: "Escucha reuniones en tiempo real, extrae resumen, decisiones y to-dos, y los agenda automáticamente en Google Calendar.", badge: "Real-time" },
      { name: "Inventory Agent", desc: "Alerta de quiebre de stock antes de que pase, basado en tus datos reales de dot-ly.", badge: "dot-ly Inv." },
      { name: "Scheduling Optimizer", desc: "Analiza tus citas de dot-ly y sugiere cómo maximizar tu tiempo disponible.", badge: "dot-ly Citas" },
      { name: "Process Builder", desc: "Documenta SOPs repetibles para que puedas delegar (a humanos o agentes).", badge: "On-demand" },
      { name: "HR Agent", desc: "Gestión de planilla, vacaciones y horas desde los datos de dot-ly.", badge: "dot-ly HR" },
    ],
  },
  {
    id: "whatsapp",
    name: "WhatsApp",
    color: "green",
    description: "Dos canales: tú con tu co-piloto y tus clientes con tu negocio.",
    agents: [
      { name: "Tu Bot Personal (Canal A)", desc: "Consulta el estado de tu negocio, pide un resumen, genera contenido o pregunta lo que necesites — directo a tu WhatsApp.", badge: "Personal" },
      { name: "Customer Bot (Canal B)", desc: "Tus clientes te escriben y el bot responde con datos reales de dot-ly: inventario, precios, citas disponibles.", badge: "Clientes" },
      { name: "Weekly Briefing", desc: "Cada lunes recibes en WhatsApp el resumen ejecutivo de tu negocio y el plan de la semana.", badge: "Lunes" },
      { name: "Alert Agent", desc: "Notificaciones inteligentes: factura vencida, lead sin respuesta, quiebre de stock.", badge: "Alertas" },
    ],
  },
]

const colorClasses: Record<string, { badge: string; badgeStyle: React.CSSProperties; agentStyle: React.CSSProperties }> = {
  indigo: {
    badge: "border",
    badgeStyle: { background: "rgba(124,107,255,.12)", color: "var(--da-violet)", borderColor: "rgba(124,107,255,.3)" },
    agentStyle: { borderColor: "rgba(124,107,255,.2)" },
  },
  violet: {
    badge: "border",
    badgeStyle: { background: "rgba(124,107,255,.12)", color: "var(--da-violet)", borderColor: "rgba(124,107,255,.3)" },
    agentStyle: { borderColor: "rgba(124,107,255,.2)" },
  },
  emerald: {
    badge: "border",
    badgeStyle: { background: "rgba(43,217,166,.12)", color: "var(--da-mint)", borderColor: "rgba(43,217,166,.3)" },
    agentStyle: { borderColor: "rgba(43,217,166,.2)" },
  },
  amber: {
    badge: "border",
    badgeStyle: { background: "rgba(245,185,69,.12)", color: "var(--da-amber)", borderColor: "rgba(245,185,69,.3)" },
    agentStyle: { borderColor: "rgba(245,185,69,.2)" },
  },
  blue: {
    badge: "border",
    badgeStyle: { background: "rgba(92,196,245,.12)", color: "var(--da-sky)", borderColor: "rgba(92,196,245,.3)" },
    agentStyle: { borderColor: "rgba(92,196,245,.2)" },
  },
  green: {
    badge: "border",
    badgeStyle: { background: "rgba(43,217,166,.12)", color: "var(--da-mint)", borderColor: "rgba(43,217,166,.3)" },
    agentStyle: { borderColor: "rgba(43,217,166,.2)" },
  },
}

export default function AgentesPage() {
  const totalAgents = categories.reduce((sum, cat) => sum + cat.agents.length, 0)

  return (
    <div style={{ color: "var(--da-text)" }}>
      {/* Header */}
      <section className="px-4 pt-16 pb-12 text-center">
        <p className="da-overline mb-3">Catálogo completo</p>
        <h1
          className="text-3xl md:text-4xl mb-3"
          style={{ fontFamily: "var(--da-font-display)", fontWeight: 900 }}
        >
          {totalAgents}+ agentes especializados
        </h1>
        <p className="max-w-lg mx-auto text-sm leading-relaxed" style={{ color: "var(--da-text-3)" }}>
          Cada agente se conecta con datos reales de tu cuenta dot-ly y actúa —
          no solo te dice qué hacer.
        </p>
      </section>

      {/* Categories */}
      <section className="px-4 pb-20 max-w-4xl mx-auto space-y-14">
        {categories.map((cat) => {
          const colors = colorClasses[cat.color]
          return (
            <div key={cat.id}>
              <div className="mb-5">
                <div
                  className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full mb-2 ${colors.badge}`}
                  style={{
                    ...colors.badgeStyle,
                    fontFamily: "var(--da-font-mono)",
                    letterSpacing: "0.04em",
                  }}
                >
                  <Sparkles size={10} />
                  {cat.name}
                </div>
                <p className="text-sm" style={{ color: "var(--da-text-3)" }}>{cat.description}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {cat.agents.map((agent) => (
                  <div
                    key={agent.name}
                    className="rounded-2xl p-5 da-hover-lift"
                    style={{
                      background: "var(--da-bg-card)",
                      border: "1px solid var(--da-border)",
                    }}
                  >
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <h3 className="text-sm font-semibold" style={{ color: "var(--da-text)" }}>{agent.name}</h3>
                      <span
                        className="text-[10px] font-medium px-2 py-0.5 rounded-full shrink-0"
                        style={{
                          ...colors.badgeStyle,
                          fontFamily: "var(--da-font-mono)",
                        }}
                      >
                        {agent.badge}
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed" style={{ color: "var(--da-text-4)" }}>{agent.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          )
        })}
      </section>

      {/* CTA */}
      <section className="px-4 py-20 text-center" style={{ borderTop: "1px solid var(--da-border)" }}>
        <h2
          className="text-2xl mb-3"
          style={{ fontFamily: "var(--da-font-display)", fontWeight: 800 }}
        >
          Activa todos los agentes hoy
        </h2>
        <p className="text-sm mb-6 max-w-sm mx-auto" style={{ color: "var(--da-text-3)" }}>
          14 días gratis. Solo necesitas tu cuenta de dot-ly.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/register">
            <Button
              className="h-12 px-8 text-base rounded-xl font-semibold text-white"
              style={{ background: "var(--da-violet)" }}
            >
              Conectar mi dot-ly
              <ArrowRight size={16} className="ml-2" />
            </Button>
          </Link>
          <Link href="/pricing">
            <Button
              variant="ghost"
              className="h-12 px-6 rounded-xl"
              style={{
                color: "var(--da-text-3)",
                border: "1px solid var(--da-border-strong)",
              }}
            >
              Ver precios
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}
