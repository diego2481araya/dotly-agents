import Link from "next/link"
import { Button } from "@/components/ui/button"
import { CheckCircle, X } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Precios — dotly agents",
  description: "Planes simples para activar tu co-fundador IA sobre dot-ly.",
}

const plans = [
  {
    name: "Starter",
    price: 29,
    period: "mes",
    desc: "Para emprendedores que quieren empezar con IA sin complicarse.",
    highlight: false,
    cta: "Empezar gratis 14 días",
    features: [
      { text: "5 agentes activos", included: true },
      { text: "Weekly Strategy Engine", included: true },
      { text: "WhatsApp personal (Canal A)", included: true },
      { text: "CFO Agent básico", included: true },
      { text: "1 negocio dot-ly conectado", included: true },
      { text: "Soporte por email", included: true },
      { text: "Content Pipeline completo", included: false },
      { text: "Meeting Agent", included: false },
      { text: "WhatsApp cliente bot (Canal B)", included: false },
      { text: "Multi-negocio", included: false },
    ],
  },
  {
    name: "Pro",
    price: 79,
    period: "mes",
    desc: "El stack completo para el emprendedor serio que quiere escalar.",
    highlight: true,
    badge: "Más popular",
    cta: "Empezar con Pro",
    features: [
      { text: "25+ agentes activos", included: true },
      { text: "Weekly Strategy Engine", included: true },
      { text: "WhatsApp personal (Canal A)", included: true },
      { text: "CFO Agent completo", included: true },
      { text: "1 negocio dot-ly conectado", included: true },
      { text: "Soporte prioritario", included: true },
      { text: "Content Pipeline + Higgsfield", included: true },
      { text: "Meeting Agent con auto-agenda", included: true },
      { text: "WhatsApp cliente bot (Canal B)", included: true },
      { text: "Multi-negocio", included: false },
    ],
  },
  {
    name: "Enterprise",
    price: 199,
    period: "mes",
    desc: "Para agencias, franquicias y negocios con múltiples marcas.",
    highlight: false,
    cta: "Hablar con el equipo",
    features: [
      { text: "Todo Pro incluido", included: true },
      { text: "Weekly Strategy Engine", included: true },
      { text: "WhatsApp personal (Canal A)", included: true },
      { text: "CFO Agent completo", included: true },
      { text: "Multi-negocio (ilimitado)", included: true },
      { text: "Soporte dedicado", included: true },
      { text: "Content Pipeline + Higgsfield", included: true },
      { text: "Meeting Agent con auto-agenda", included: true },
      { text: "WhatsApp cliente bot (Canal B)", included: true },
      { text: "Agentes personalizados + API", included: true },
    ],
  },
]

const faqs = [
  {
    q: "¿Necesito tener dot-ly para usar dotly agents?",
    a: "Sí, dotly agents está diseñado exclusivamente para negocios que ya operan en dot-ly. Conectas con tu API key y los agentes trabajan con tus datos reales.",
  },
  {
    q: "¿Cómo funciona el período de prueba?",
    a: "14 días completamente gratis en el plan Starter. Sin tarjeta de crédito requerida. Si en 14 días no recuperaste más de 8 horas de trabajo, te devolvemos tu tiempo.",
  },
  {
    q: "¿Puedo cambiar de plan después?",
    a: "Sí, puedes subir o bajar de plan en cualquier momento. El cambio aplica al siguiente ciclo de facturación.",
  },
  {
    q: "¿Los agentes funcionan en español?",
    a: "100%. dotly agents está diseñado para LATAM — todos los agentes responden, generan contenido y analizan datos en español.",
  },
  {
    q: "¿Qué pasa con mis datos de dot-ly?",
    a: "Tus datos nunca salen de tu cuenta de dot-ly. Los agentes leen la información para analizarla, pero no almacenamos tu información comercial.",
  },
]

export default function PricingPage() {
  return (
    <div style={{ color: "var(--da-text)" }}>
      {/* Header */}
      <section className="px-4 pt-16 pb-12 text-center">
        <p className="da-overline mb-3">Precios</p>
        <h1
          className="text-3xl md:text-4xl mb-3"
          style={{ fontFamily: "var(--da-font-display)", fontWeight: 900 }}
        >
          Simple. Sin sorpresas.
        </h1>
        <p className="max-w-md mx-auto text-sm leading-relaxed" style={{ color: "var(--da-text-3)" }}>
          Todos los planes incluyen 14 días gratis. Cancela cuando quieras.
          Requiere cuenta activa en dot-ly.
        </p>
      </section>

      {/* Plans */}
      <section className="px-4 pb-20">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-5">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className="relative rounded-2xl flex flex-col da-hover-lift"
              style={
                plan.highlight
                  ? {
                      background: "rgba(124,107,255,.08)",
                      border: "1px solid rgba(124,107,255,.4)",
                      boxShadow: "var(--da-glow)",
                    }
                  : {
                      background: "var(--da-bg-card)",
                      border: "1px solid var(--da-border)",
                    }
              }
            >
              {plan.badge && (
                <div
                  className="absolute -top-3.5 left-1/2 -translate-x-1/2 text-white text-xs font-semibold px-3 py-1 rounded-full"
                  style={{
                    background: "var(--da-violet)",
                    fontFamily: "var(--da-font-mono)",
                    letterSpacing: "0.06em",
                  }}
                >
                  {plan.badge}
                </div>
              )}

              <div className="p-6" style={{ borderBottom: "1px solid var(--da-border)" }}>
                <p className="text-sm" style={{ color: "var(--da-text-3)" }}>{plan.name}</p>
                <div className="flex items-baseline gap-1 mt-1 mb-1">
                  <span
                    className="text-4xl"
                    style={{ fontFamily: "var(--da-font-display)", fontWeight: 900, color: "var(--da-text)" }}
                  >
                    ${plan.price}
                  </span>
                  <span className="text-sm" style={{ color: "var(--da-text-4)" }}>/{plan.period}</span>
                </div>
                <p className="text-xs leading-relaxed" style={{ color: "var(--da-text-4)" }}>{plan.desc}</p>
              </div>

              <ul className="p-6 space-y-3 flex-1">
                {plan.features.map((f) => (
                  <li
                    key={f.text}
                    className="flex items-center gap-2.5 text-sm"
                    style={{ color: f.included ? "var(--da-text-2)" : "var(--da-text-4)" }}
                  >
                    {f.included
                      ? <CheckCircle size={13} className="shrink-0" style={{ color: "var(--da-violet)" }} />
                      : <X size={13} className="shrink-0" style={{ color: "var(--da-border-strong)" }} />
                    }
                    {f.text}
                  </li>
                ))}
              </ul>

              <div className="p-6 pt-0">
                <Link href={plan.name === "Enterprise" ? "/contact" : "/register"}>
                  <Button
                    className="w-full rounded-xl h-11 font-semibold text-white"
                    style={
                      plan.highlight
                        ? { background: "var(--da-violet)" }
                        : {
                            background: "var(--da-bg-elevated)",
                            border: "1px solid var(--da-border-strong)",
                            color: "var(--da-text-2)",
                          }
                    }
                  >
                    {plan.cta}
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center mt-6 text-xs" style={{ color: "var(--da-text-4)" }}>
          Precios en USD. Facturación mensual o anual (10% descuento).
        </p>
      </section>

      {/* FAQs */}
      <section className="px-4 py-20" style={{ borderTop: "1px solid var(--da-border)" }}>
        <div className="max-w-2xl mx-auto">
          <h2
            className="text-2xl text-center mb-10"
            style={{ fontFamily: "var(--da-font-display)", fontWeight: 800 }}
          >
            Preguntas frecuentes
          </h2>
          <div className="space-y-6">
            {faqs.map((faq) => (
              <div key={faq.q} className="pb-6" style={{ borderBottom: "1px solid var(--da-border)" }}>
                <p className="font-medium mb-2" style={{ color: "var(--da-text)" }}>{faq.q}</p>
                <p className="text-sm leading-relaxed" style={{ color: "var(--da-text-3)" }}>{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="px-4 py-20 text-center">
        <h2
          className="text-2xl mb-3"
          style={{ fontFamily: "var(--da-font-display)", fontWeight: 800 }}
        >
          ¿Listo para empezar?
        </h2>
        <p className="text-sm mb-6" style={{ color: "var(--da-text-3)" }}>14 días gratis. Sin tarjeta de crédito.</p>
        <Link href="/register">
          <Button
            className="h-12 px-8 text-base rounded-xl font-semibold text-white"
            style={{ background: "var(--da-violet)" }}
          >
            Conectar mi dot-ly gratis
          </Button>
        </Link>
      </section>
    </div>
  )
}
