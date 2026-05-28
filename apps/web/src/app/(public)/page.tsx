import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
  TrendingUp, Bot, DollarSign, FileText,
  Users, Calendar, BarChart3, Package, Zap, ArrowRight,
  CheckCircle, Sparkles,
} from "lucide-react"

/* ─── Large network SVG art ─── */
function AgentNetworkArt() {
  const lines: [number, number, number, number][] = [
    [200, 200, 200, 60],  [200, 200, 330, 130], [200, 200, 330, 270],
    [200, 200, 200, 340], [200, 200, 70,  270],  [200, 200, 70,  130],
    [200, 60,  100, 30],  [200, 60,  300, 30],
    [330, 130, 370, 60],  [330, 130, 390, 160],
    [330, 270, 390, 240], [330, 270, 380, 310],
    [200, 340, 280, 390], [200, 340, 120, 390],
    [70,  270, 30,  300], [70,  270, 20,  220],
    [70,  130, 20,  80],  [70,  130, 30,  170],
    [100, 30,  60,  10],  [300, 30,  340, 10],
    [390, 160, 410, 140], [380, 310, 400, 340],
  ]
  const coloredNodes = [
    { cx: 200, cy: 200, r: 18, fill: "#7C6BFF" },
    { cx: 200, cy: 60,  r: 9,  fill: "#2BD9A6" },
    { cx: 330, cy: 130, r: 9,  fill: "#F5B945" },
    { cx: 330, cy: 270, r: 9,  fill: "#FF6B5B" },
    { cx: 200, cy: 340, r: 9,  fill: "#5CC4F5" },
    { cx: 70,  cy: 270, r: 9,  fill: "#7C6BFF" },
    { cx: 70,  cy: 130, r: 9,  fill: "#2BD9A6" },
  ]
  const smallNodes = [
    { cx: 100, cy: 30  }, { cx: 300, cy: 30  },
    { cx: 370, cy: 60  }, { cx: 390, cy: 160 },
    { cx: 380, cy: 310 }, { cx: 280, cy: 390 },
    { cx: 120, cy: 390 }, { cx: 30,  cy: 300 },
    { cx: 20,  cy: 220 }, { cx: 20,  cy: 80  },
    { cx: 30,  cy: 170 }, { cx: 60,  cy: 10  },
    { cx: 340, cy: 10  }, { cx: 410, cy: 140 },
    { cx: 400, cy: 340 },
  ]

  return (
    <svg
      viewBox="0 0 420 420"
      fill="none"
      className="absolute right-0 top-0 w-[70vw] max-w-[600px] h-auto pointer-events-none"
      style={{ opacity: 0.18 }}
      aria-hidden="true"
    >
      {lines.map(([x1, y1, x2, y2], i) => (
        <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#3A3A4A" strokeWidth="1" />
      ))}
      {smallNodes.map((n, i) => (
        <circle key={i} cx={n.cx} cy={n.cy} r="4.5" fill="#FAFAFA" />
      ))}
      {coloredNodes.map((n, i) => (
        <circle key={i} {...n} />
      ))}
    </svg>
  )
}

const marqueeItems = [
  { value: "16h", label: "recuperadas por semana", color: "var(--da-violet)" },
  { value: "25+", label: "agentes especializados", color: "var(--da-mint)" },
  { value: "137", label: "módulos dot-ly conectados", color: "var(--da-amber)" },
  { value: "24/7", label: "piloto automático", color: "var(--da-coral)" },
  { value: "$0", label: "en nómina adicional", color: "var(--da-sky)" },
  { value: "5min", label: "para activar los agentes", color: "var(--da-violet)" },
]

const painPoints = [
  { stat: "61%", text: "de solopreneurs subestimó lo difícil de manejar todos los roles solo" },
  { stat: "16h", text: "por semana perdidas en tareas admin que no generan dinero" },
  { stat: "45%", text: "considera abandonar el negocio por no conseguir clientes consistentemente" },
  { stat: "72%", text: "cita ingresos inconsistentes como razón para rendirse" },
]

const steps = [
  { number: "01", title: "Conectas tu dot-ly", desc: "Ingresa tu API key y en segundos los agentes tienen acceso a tus facturas, clientes, inventario, leads y más.", icon: Zap, color: "var(--da-violet)" },
  { number: "02", title: "Los agentes trabajan", desc: "Estrategia semanal automática, contenido generado, alertas de cobro, seguimiento de leads — todo sin que hagas nada.", icon: Bot, color: "var(--da-mint)" },
  { number: "03", title: "Tú te enfocas en crecer", desc: "Recuperas 16 horas a la semana. Tu negocio funciona mientras vives. Los agentes escalan contigo.", icon: TrendingUp, color: "var(--da-amber)" },
]

const agentCategories = [
  { name: "Estrategia & Research", color: "var(--da-violet)", agents: ["ICP Builder", "Market Research", "Competitor Intel", "Weekly Strategy Engine", "Trend Scanner", "Value Prop Refiner"] },
  { name: "Contenido & Marketing", color: "var(--da-sky)", agents: ["Content Strategist", "LinkedIn Writer", "Instagram Creator", "TikTok Scripter", "Video Creator", "Ad Copy Generator", "Email Sequences", "SEO Planner"] },
  { name: "Ventas & CRM", color: "var(--da-mint)", agents: ["Lead Qualifier", "Email Outreach", "Follow-up Agent", "Sales Script", "Proposal Generator"] },
  { name: "Finanzas — CFO Agent", color: "var(--da-amber)", agents: ["CFO Agent", "Invoice Tracker", "Tax Advisor", "Revenue Forecast", "Expense Analyzer"] },
  { name: "Operaciones", color: "var(--da-pearl)", agents: ["Meeting Agent", "Inventory Agent", "Scheduling Optimizer", "Process Builder", "HR Agent"] },
  { name: "WhatsApp", color: "var(--da-coral)", agents: ["Bot Personal (Canal A)", "Customer Bot (Canal B)", "Weekly Briefing", "Alert Agent"] },
]

const integrations = [
  { icon: DollarSign, title: "Facturas electrónicas", desc: "CFO Agent calcula flujo de caja real desde tus facturas de Hacienda" },
  { icon: Users, title: "CRM de clientes", desc: "Leads y clientes alimentan el Sales Agent para seguimientos automáticos" },
  { icon: Package, title: "Inventario", desc: "Inventory Agent alerta antes de que te quedes sin stock" },
  { icon: Calendar, title: "Citas y agenda", desc: "Scheduling Agent optimiza tus horas disponibles automáticamente" },
  { icon: BarChart3, title: "Ventas POS", desc: "Analítica de ventas en tiempo real con insights accionables" },
  { icon: FileText, title: "Reportes ejecutivos", desc: "Genera reportes completos de tu negocio en segundos" },
]

export default function LandingPage() {
  const allItems = [...marqueeItems, ...marqueeItems]

  return (
    <div style={{ color: "var(--da-text)", background: "var(--da-bg)" }}>

      {/* ══════════════════════════════════
          HERO — Full Colossal editorial
      ══════════════════════════════════ */}
      <section
        className="relative min-h-screen flex flex-col overflow-hidden"
        style={{ paddingTop: "5rem" }}
      >
        {/* Network art — right background */}
        <AgentNetworkArt />

        {/* Color blobs */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
          {/* Violet primary orb — upper right */}
          <div
            className="da-float-1 absolute"
            style={{
              right: "5%", top: "10%",
              width: "45vw", height: "45vw", maxWidth: "520px", maxHeight: "520px",
              background: "radial-gradient(circle at center, rgba(124,107,255,.22) 0%, transparent 70%)",
              filter: "blur(60px)",
            }}
          />
          {/* Mint orb — lower left */}
          <div
            className="da-float-2 absolute"
            style={{
              left: "-5%", bottom: "15%",
              width: "35vw", height: "35vw", maxWidth: "400px", maxHeight: "400px",
              background: "radial-gradient(circle at center, rgba(43,217,166,.14) 0%, transparent 70%)",
              filter: "blur(80px)",
            }}
          />
          {/* Amber accent — far right middle */}
          <div
            className="da-float-3 absolute"
            style={{
              right: "-3%", top: "45%",
              width: "20vw", height: "20vw", maxWidth: "220px", maxHeight: "220px",
              background: "radial-gradient(circle at center, rgba(245,185,69,.12) 0%, transparent 70%)",
              filter: "blur(60px)",
            }}
          />
          {/* Coral dot — upper left */}
          <div
            className="da-float-1 absolute"
            style={{
              left: "8%", top: "25%",
              width: "12vw", height: "12vw", maxWidth: "140px", maxHeight: "140px",
              background: "radial-gradient(circle at center, rgba(255,107,91,.1) 0%, transparent 70%)",
              filter: "blur(40px)",
            }}
          />
        </div>

        {/* Top bar: badge + live count */}
        <div className="relative z-10 flex items-center justify-between px-6 mb-8">
          <div
            className="inline-flex items-center gap-2 text-xs font-medium px-3 py-1.5 rounded-full"
            style={{
              background: "rgba(124,107,255,.12)",
              border: "1px solid rgba(124,107,255,.3)",
              color: "var(--da-violet)",
              fontFamily: "var(--da-font-mono)",
              letterSpacing: "0.08em",
            }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full animate-pulse"
              style={{ background: "var(--da-violet)" }}
            />
            Exclusivo para dot-ly
          </div>
          <div
            className="text-xs px-3 py-1.5 rounded-full"
            style={{
              background: "var(--da-bg-elevated)",
              border: "1px solid var(--da-border)",
              color: "var(--da-text-3)",
              fontFamily: "var(--da-font-mono)",
              letterSpacing: "0.06em",
            }}
          >
            25+ AGENTES ACTIVOS
          </div>
        </div>

        {/* Giant editorial headline */}
        <div className="relative z-10 px-4 sm:px-6 flex-1 flex flex-col justify-center">
          {/* DOTLY — fills viewport width */}
          <div style={{ lineHeight: 0.86, userSelect: "none" }}>
            <span
              className="block"
              style={{
                fontFamily: "var(--da-font-display)",
                fontWeight: 900,
                letterSpacing: "-0.03em",
                fontSize: "clamp(4.5rem, 25vw, 28rem)",
                color: "var(--da-text)",
              }}
            >
              DOTLY
            </span>
          </div>

          {/* AGENTS row + description alongside */}
          <div className="flex flex-col md:flex-row md:items-end gap-6 md:gap-8" style={{ marginTop: "-0.02em" }}>
            <div style={{ lineHeight: 0.86, userSelect: "none", flexShrink: 0 }}>
              <span
                className="block"
                style={{
                  fontFamily: "var(--da-font-display)",
                  fontWeight: 900,
                  letterSpacing: "-0.03em",
                  fontSize: "clamp(3.5rem, 21vw, 22rem)",
                  color: "var(--da-violet)",
                }}
              >
                AGENTS
              </span>
            </div>

            {/* Description — floats alongside AGENTS on desktop */}
            <div
              className="md:pb-6 max-w-sm"
              style={{ fontFamily: "var(--da-font-ui)" }}
            >
              <p
                className="text-base leading-relaxed mb-5"
                style={{ color: "var(--da-text-3)" }}
              >
                Conecta tu cuenta de dot-ly y activa 25+ agentes que trabajan por ti —
                estrategia, contenido, ventas y finanzas en piloto automático.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/register">
                  <Button
                    className="h-11 px-6 rounded-xl font-semibold text-white text-sm"
                    style={{ background: "var(--da-violet)" }}
                  >
                    Conectar mi dot-ly
                    <ArrowRight size={14} className="ml-1.5" />
                  </Button>
                </Link>
                <Link href="/agentes">
                  <Button
                    variant="ghost"
                    className="h-11 px-5 rounded-xl text-sm"
                    style={{
                      color: "var(--da-text-3)",
                      border: "1px solid var(--da-border-strong)",
                    }}
                  >
                    Ver agentes
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom stats — solid color metric cards */}
        <div className="relative z-10 px-4 sm:px-6 pt-12 pb-8">
          <div
            className="h-px mb-8"
            style={{ background: "var(--da-border)" }}
          />
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-2xl">
            {[
              { value: "16h", label: "recuperadas/semana", cls: "da-card-violet" },
              { value: "25+", label: "agentes IA activos", cls: "da-card-mint" },
              { value: "137", label: "módulos dot-ly", cls: "da-card-amber" },
              { value: "24/7", label: "piloto automático", cls: "da-card-coral" },
            ].map((s) => (
              <div
                key={s.value}
                className={`${s.cls} rounded-2xl p-4 da-hover-lift`}
              >
                <p
                  style={{
                    fontFamily: "var(--da-font-display)",
                    fontWeight: 900,
                    fontSize: "1.75rem",
                    lineHeight: 1,
                  }}
                >
                  {s.value}
                </p>
                <p
                  style={{
                    fontFamily: "var(--da-font-mono)",
                    fontSize: "10px",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    opacity: 0.7,
                    marginTop: "4px",
                  }}
                >
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════
          MARQUEE TICKER
      ══════════════════════════════════ */}
      <div
        className="overflow-hidden border-y py-4"
        style={{ borderColor: "var(--da-border)", background: "var(--da-bg-elevated)" }}
      >
        <div className="da-marquee">
          {allItems.map((item, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-3"
              style={{ paddingLeft: "3rem", paddingRight: "3rem" }}
            >
              <span
                style={{
                  fontFamily: "var(--da-font-display)",
                  fontWeight: 900,
                  fontSize: "1.25rem",
                  color: item.color,
                }}
              >
                {item.value}
              </span>
              <span
                style={{
                  fontFamily: "var(--da-font-mono)",
                  fontSize: "11px",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "var(--da-text-3)",
                }}
              >
                {item.label}
              </span>
              <span style={{ color: "var(--da-border-strong)", fontSize: "1.5rem" }}>·</span>
            </span>
          ))}
        </div>
      </div>

      {/* ══════════════════════════════════
          PAIN POINTS — Bold editorial
      ══════════════════════════════════ */}
      <section className="px-4 sm:px-6 py-20 max-w-5xl mx-auto">
        <div className="mb-12">
          <p className="da-overline mb-4">El problema real</p>
          <h2
            className="text-4xl md:text-5xl lg:text-6xl leading-none"
            style={{ fontFamily: "var(--da-font-display)", fontWeight: 900, letterSpacing: "-0.03em" }}
          >
            Manejar un negocio solo{" "}
            <span style={{ color: "var(--da-text-3)" }}>no debería</span>{" "}
            <br className="hidden md:block" />
            <span style={{ color: "var(--da-violet)" }}>costarte la cordura</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px" style={{ background: "var(--da-border)" }}>
          {painPoints.map((p, i) => (
            <div
              key={i}
              className="p-8 flex gap-6 items-start da-hover-lift"
              style={{ background: "var(--da-bg)" }}
            >
              <span
                style={{
                  fontFamily: "var(--da-font-display)",
                  fontWeight: 900,
                  fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
                  lineHeight: 1,
                  letterSpacing: "-0.03em",
                  color: "var(--da-violet)",
                  minWidth: "5rem",
                  flexShrink: 0,
                }}
              >
                {p.stat}
              </span>
              <p
                className="text-base leading-relaxed pt-1"
                style={{ color: "var(--da-text-3)" }}
              >
                {p.text}
              </p>
            </div>
          ))}
        </div>
        <p
          className="mt-4 text-xs"
          style={{ color: "var(--da-text-4)", fontFamily: "var(--da-font-mono)" }}
        >
          Fuente: Simply Business 2025 Solopreneur Report · Salesforce · Entrepreneur.com
        </p>
      </section>

      {/* ══════════════════════════════════
          HOW IT WORKS
      ══════════════════════════════════ */}
      <section
        className="py-20 border-y"
        style={{ borderColor: "var(--da-border)", background: "var(--da-bg-elevated)" }}
      >
        <div className="px-4 sm:px-6 max-w-5xl mx-auto">
          <div className="mb-12">
            <p className="da-overline mb-4">Cómo funciona</p>
            <h2
              className="text-4xl md:text-5xl leading-none"
              style={{ fontFamily: "var(--da-font-display)", fontWeight: 900, letterSpacing: "-0.03em" }}
            >
              En 3 pasos,{" "}
              <span style={{ color: "var(--da-violet)" }}>tu negocio corre solo</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-px" style={{ background: "var(--da-border)" }}>
            {steps.map((step) => {
              const Icon = step.icon
              return (
                <div
                  key={step.number}
                  className="p-8 da-hover-lift flex flex-col gap-5"
                  style={{ background: "var(--da-bg-elevated)" }}
                >
                  <div className="flex items-center justify-between">
                    <span
                      style={{
                        fontFamily: "var(--da-font-display)",
                        fontWeight: 900,
                        fontSize: "4rem",
                        lineHeight: 1,
                        letterSpacing: "-0.04em",
                        color: step.color,
                        opacity: 0.25,
                      }}
                    >
                      {step.number}
                    </span>
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center"
                      style={{
                        background: `${step.color}18`,
                        border: `1px solid ${step.color}40`,
                      }}
                    >
                      <Icon size={18} style={{ color: step.color }} />
                    </div>
                  </div>
                  <div>
                    <h3
                      className="text-lg font-semibold mb-2"
                      style={{ color: "var(--da-text)" }}
                    >
                      {step.title}
                    </h3>
                    <p className="text-sm leading-relaxed" style={{ color: "var(--da-text-3)" }}>
                      {step.desc}
                    </p>
                  </div>
                  <div
                    className="w-8 h-1 rounded-full mt-auto"
                    style={{ background: step.color }}
                  />
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════
          AGENT CATEGORIES
      ══════════════════════════════════ */}
      <section className="py-20 px-4 sm:px-6 max-w-5xl mx-auto">
        <div className="mb-12">
          <p className="da-overline mb-4">25+ Agentes especializados</p>
          <h2
            className="text-4xl md:text-5xl leading-none"
            style={{ fontFamily: "var(--da-font-display)", fontWeight: 900, letterSpacing: "-0.03em" }}
          >
            Un equipo completo.{" "}
            <span style={{ color: "var(--da-violet)" }}>Sin nómina.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {agentCategories.map((cat) => (
            <div
              key={cat.name}
              className="rounded-2xl overflow-hidden da-hover-lift"
              style={{ border: "1px solid var(--da-border)", background: "var(--da-bg-card)" }}
            >
              {/* Category header */}
              <div
                className="px-5 py-4 flex items-center gap-2"
                style={{
                  background: `${cat.color}12`,
                  borderBottom: `1px solid ${cat.color}25`,
                }}
              >
                <Sparkles size={12} style={{ color: cat.color }} />
                <span
                  style={{
                    fontFamily: "var(--da-font-mono)",
                    fontSize: "11px",
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                    color: cat.color,
                    fontWeight: 600,
                  }}
                >
                  {cat.name}
                </span>
              </div>
              {/* Agents list */}
              <div className="px-5 py-4 space-y-2">
                {cat.agents.map((agent) => (
                  <div
                    key={agent}
                    className="flex items-center gap-2.5 py-1"
                  >
                    <div
                      className="w-1.5 h-1.5 rounded-full shrink-0"
                      style={{ background: cat.color, opacity: 0.6 }}
                    />
                    <span
                      className="text-sm"
                      style={{ color: "var(--da-text-2)" }}
                    >
                      {agent}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link href="/agentes">
            <Button
              variant="ghost"
              className="rounded-xl text-sm"
              style={{
                color: "var(--da-violet)",
                border: "1px solid rgba(124,107,255,.3)",
              }}
            >
              Ver todos los agentes y sus capacidades
              <ArrowRight size={14} className="ml-2" />
            </Button>
          </Link>
        </div>
      </section>

      {/* ══════════════════════════════════
          DOT-LY INTEGRATION
      ══════════════════════════════════ */}
      <section
        className="py-20 border-y"
        style={{ borderColor: "var(--da-border)", background: "var(--da-bg-elevated)" }}
      >
        <div className="px-4 sm:px-6 max-w-5xl mx-auto">
          <div className="mb-12">
            <p className="da-overline mb-4">Integración nativa con dot-ly</p>
            <h2
              className="text-4xl md:text-5xl leading-none"
              style={{ fontFamily: "var(--da-font-display)", fontWeight: 900, letterSpacing: "-0.03em" }}
            >
              Construido sobre dot-ly —
              <br />
              <span style={{ color: "var(--da-text-3)" }}>no a pesar de él</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px" style={{ background: "var(--da-border)" }}>
            {integrations.map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.title}
                  className="p-6 flex gap-4 da-hover-lift"
                  style={{ background: "var(--da-bg-elevated)" }}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                    style={{
                      background: "rgba(124,107,255,.12)",
                      border: "1px solid rgba(124,107,255,.2)",
                    }}
                  >
                    <Icon size={16} style={{ color: "var(--da-violet)" }} />
                  </div>
                  <div>
                    <p
                      className="font-semibold text-sm mb-1"
                      style={{ color: "var(--da-text)" }}
                    >
                      {item.title}
                    </p>
                    <p className="text-xs leading-relaxed" style={{ color: "var(--da-text-4)" }}>
                      {item.desc}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════
          PRICING
      ══════════════════════════════════ */}
      <section className="py-20 px-4 sm:px-6 max-w-5xl mx-auto">
        <div className="mb-12">
          <p className="da-overline mb-4">Precios</p>
          <h2
            className="text-4xl md:text-5xl leading-none"
            style={{ fontFamily: "var(--da-font-display)", fontWeight: 900, letterSpacing: "-0.03em" }}
          >
            Simple.{" "}
            <span style={{ color: "var(--da-text-3)" }}>Sin sorpresas.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              name: "Starter", price: "$29", period: "/mes",
              features: ["5 agentes activos", "Estrategia semanal", "WhatsApp personal", "1 negocio dot-ly"],
              cta: "Empezar gratis 14 días", highlight: false,
            },
            {
              name: "Pro", price: "$79", period: "/mes",
              badge: "Más popular",
              features: ["25+ agentes activos", "Content pipeline completo", "WhatsApp + cliente bot", "CFO Agent completo", "Meeting Agent"],
              cta: "Empezar con Pro", highlight: true,
            },
            {
              name: "Enterprise", price: "$199", period: "/mes",
              features: ["Todo Pro incluido", "Multi-negocio ilimitado", "Agentes personalizados", "Soporte dedicado", "API access"],
              cta: "Hablar con el equipo", highlight: false,
            },
          ].map((plan) => (
            <div
              key={plan.name}
              className="relative rounded-2xl flex flex-col da-hover-lift"
              style={
                plan.highlight
                  ? { background: "rgba(124,107,255,.08)", border: "1px solid rgba(124,107,255,.4)", boxShadow: "var(--da-glow)" }
                  : { background: "var(--da-bg-card)", border: "1px solid var(--da-border)" }
              }
            >
              {plan.badge && (
                <div
                  className="absolute -top-3.5 left-1/2 -translate-x-1/2 text-white text-xs font-semibold px-3 py-1 rounded-full"
                  style={{ background: "var(--da-violet)", fontFamily: "var(--da-font-mono)", letterSpacing: "0.06em" }}
                >
                  {plan.badge}
                </div>
              )}
              <div className="p-6" style={{ borderBottom: "1px solid var(--da-border)" }}>
                <p className="text-sm mb-2" style={{ color: "var(--da-text-3)" }}>{plan.name}</p>
                <div className="flex items-baseline gap-1">
                  <span style={{ fontFamily: "var(--da-font-display)", fontWeight: 900, fontSize: "2.5rem", color: "var(--da-text)" }}>
                    {plan.price}
                  </span>
                  <span className="text-sm" style={{ color: "var(--da-text-4)" }}>{plan.period}</span>
                </div>
              </div>
              <ul className="p-6 space-y-3 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2.5 text-sm" style={{ color: "var(--da-text-2)" }}>
                    <CheckCircle size={13} className="shrink-0" style={{ color: "var(--da-violet)" }} />
                    {f}
                  </li>
                ))}
              </ul>
              <div className="p-6 pt-0">
                <Link href={plan.name === "Enterprise" ? "/contact" : "/register"}>
                  <Button
                    className="w-full rounded-xl h-11 font-semibold"
                    style={
                      plan.highlight
                        ? { background: "var(--da-violet)", color: "#fff" }
                        : { background: "var(--da-bg-elevated)", border: "1px solid var(--da-border-strong)", color: "var(--da-text-2)" }
                    }
                  >
                    {plan.cta}
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
        <p className="text-center mt-6 text-xs" style={{ color: "var(--da-text-4)", fontFamily: "var(--da-font-mono)" }}>
          Precios en USD · Requiere cuenta activa en dot-ly.com
        </p>
      </section>

      {/* ══════════════════════════════════
          FINAL CTA — Editorial repeat
      ══════════════════════════════════ */}
      <section
        className="py-24 border-t overflow-hidden relative"
        style={{ borderColor: "var(--da-border)", background: "var(--da-bg-elevated)" }}
      >
        {/* Background glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse 70% 60% at 50% 100%, rgba(124,107,255,.12) 0%, transparent 70%)",
          }}
          aria-hidden="true"
        />
        <div className="relative z-10 px-4 sm:px-6 max-w-4xl mx-auto text-center">
          <p className="da-overline mb-6">Empieza hoy</p>
          <h2
            className="leading-none mb-8"
            style={{
              fontFamily: "var(--da-font-display)",
              fontWeight: 900,
              letterSpacing: "-0.03em",
              fontSize: "clamp(2.5rem, 8vw, 7rem)",
            }}
          >
            Tu negocio merece un{" "}
            <span style={{ color: "var(--da-violet)" }}>co-fundador</span>{" "}
            que nunca duerme
          </h2>
          <p
            className="text-lg leading-relaxed mb-8 max-w-lg mx-auto"
            style={{ color: "var(--da-text-3)" }}
          >
            En menos de 5 minutos conectas dot-ly y los agentes empiezan a trabajar.
            Sin configuración compleja. Sin código. Solo resultados.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/register">
              <Button
                className="h-12 px-8 text-base rounded-xl font-semibold text-white"
                style={{ background: "var(--da-violet)" }}
              >
                Conectar mi dot-ly gratis
                <ArrowRight size={16} className="ml-2" />
              </Button>
            </Link>
            <Link href="/pricing">
              <Button
                variant="ghost"
                className="h-12 px-6 text-base rounded-xl"
                style={{ color: "var(--da-text-3)", border: "1px solid var(--da-border-strong)" }}
              >
                Ver precios
              </Button>
            </Link>
          </div>
          <p
            className="mt-8 text-xs"
            style={{ color: "var(--da-text-4)", fontFamily: "var(--da-font-mono)" }}
          >
            14 DÍAS GRATIS · SIN TARJETA DE CRÉDITO · CANCELA CUANDO QUIERAS
          </p>
        </div>
      </section>
    </div>
  )
}
