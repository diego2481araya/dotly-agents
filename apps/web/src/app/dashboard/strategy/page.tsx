"use client"

import { useState } from "react"
import { TrendingUp, RefreshCw, Video, FileText, Image, LayoutGrid, Lightbulb, Target, Share2, MessageCircle } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { apiFetch, isDotlyConnected } from "@/lib/api"

type Platform = "linkedin" | "instagram" | "tiktok" | "twitter"
type ContentType = "video" | "image" | "carousel" | "text"

interface ContentItem {
  platform: Platform
  type: ContentType
  topic: string
  hook: string
  scheduledFor?: string
}

interface Strategy {
  weekOf: string
  summary: string
  priorities: string[]
  keyInsights: string[]
  contentPlan: ContentItem[]
}

const DEFAULT_STRATEGY: Strategy = {
  weekOf: "Semana del 26 de mayo",
  summary: "Esta semana el foco es posicionamiento de autoridad y generación de leads calificados. Aprovechar el momentum del Q2 con contenido educativo y testimonios.",
  priorities: [
    "Publicar caso de éxito de cliente reciente",
    "Contactar 5 leads del pipeline con propuesta personalizada",
    "Grabar video explicando el valor diferencial del servicio",
  ],
  keyInsights: [
    "Tu industria tiene pico de búsquedas los martes y jueves",
    "Los posts con preguntas directas tienen 40% más engagement",
    "3 leads llevan +7 días sin respuesta — seguimiento urgente",
  ],
  contentPlan: [
    { platform: "linkedin", type: "text", topic: "¿Por qué el 70% de los negocios LATAM no escala? (y cómo evitarlo)", hook: "Después de trabajar con +50 emprendedores, noté un patrón...", scheduledFor: "Lun 9am" },
    { platform: "instagram", type: "carousel", topic: "5 errores financieros que cometen los emprendedores en Q2", hook: "Desliza antes de cometer el #3", scheduledFor: "Mar 10am" },
    { platform: "tiktok", type: "video", topic: "Un día en la vida de un emprendedor organizado con IA", hook: "Así uso IA para no perder ni un lead", scheduledFor: "Mié 6pm" },
    { platform: "twitter", type: "text", topic: "Thread: cómo construí un pipeline de ventas con WhatsApp + IA", hook: "Spoiler: sin gastar en ads", scheduledFor: "Jue 8am" },
    { platform: "instagram", type: "image", topic: "Testimonio cliente — resultado en 30 días", hook: "\"No pensé que funcionaría tan rápido\"", scheduledFor: "Vie 11am" },
    { platform: "linkedin", type: "carousel", topic: "Métricas que todo emprendedor LATAM debería revisar cada semana", hook: "Guarda este post para el domingo", scheduledFor: "Sáb 9am" },
  ],
}

const PLATFORM_CONFIG: Record<Platform, { label: string; color: string; Icon: React.ElementType }> = {
  linkedin: { label: "LinkedIn", color: "text-blue-400 bg-blue-400/10", Icon: Share2 },
  instagram: { label: "Instagram", color: "text-pink-400 bg-pink-400/10", Icon: Image },
  tiktok: { label: "TikTok", color: "text-violet-400 bg-violet-400/10", Icon: Video },
  twitter: { label: "X / Twitter", color: "text-slate-300 bg-slate-700", Icon: MessageCircle },
}

const TYPE_ICONS: Record<ContentType, React.ElementType> = {
  video: Video, image: Image, carousel: LayoutGrid, text: FileText,
}

export default function StrategyPage() {
  const [strategy, setStrategy] = useState<Strategy>(DEFAULT_STRATEGY)
  const [generating, setGenerating] = useState(false)
  const connected = typeof window !== "undefined" && isDotlyConnected()

  async function regenerate() {
    if (!connected) return
    setGenerating(true)
    try {
      const snapshot = await apiFetch<Record<string, unknown>>("/dotly/snapshot")
      const result = await apiFetch<Strategy>("/strategy/weekly/generate/sync", {
        method: "POST",
        body: JSON.stringify({
          businessProfile: {
            name: (snapshot as { business?: { name?: string } }).business?.name || "Mi negocio",
            industry: (snapshot as { business?: { industry?: string } }).business?.industry || "Servicios",
            description: "Emprendedor LATAM",
            targetMarket: "PYMES",
            teamSize: 1,
          },
          dotlyMetrics: snapshot,
          userId: "user",
        }),
      })
      if (result) setStrategy(result)
    } catch {
      // keep current
    } finally {
      setGenerating(false)
    }
  }

  return (
    <div className="px-4 py-6 space-y-5 max-w-md mx-auto">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-xl font-bold text-white flex items-center gap-2">
            <TrendingUp size={20} className="text-indigo-400" />
            Estrategia Semanal
          </h1>
          <p className="text-slate-500 text-xs mt-0.5">{strategy.weekOf}</p>
        </div>
        <Button
          size="sm"
          onClick={regenerate}
          disabled={generating}
          className="bg-indigo-600 hover:bg-indigo-700 text-white h-8 text-xs"
        >
          <RefreshCw size={12} className={`mr-1 ${generating ? "animate-spin" : ""}`} />
          {generating ? "Generando..." : "Regenerar"}
        </Button>
      </div>

      {/* Summary */}
      <Card className="bg-slate-900 border-slate-800">
        <CardContent className="p-4">
          <p className="text-sm text-slate-300 leading-relaxed">{strategy.summary}</p>
        </CardContent>
      </Card>

      {/* Prioridades */}
      <div>
        <h2 className="text-sm font-semibold text-white mb-2 flex items-center gap-2">
          <Target size={14} className="text-indigo-400" /> Prioridades esta semana
        </h2>
        <div className="space-y-2">
          {strategy.priorities.map((p, i) => (
            <div key={i} className="flex items-start gap-3 bg-slate-900 border border-slate-800 rounded-xl px-4 py-3">
              <span className="w-5 h-5 rounded-full bg-indigo-600 flex items-center justify-center text-[10px] font-bold text-white shrink-0 mt-0.5">{i + 1}</span>
              <p className="text-sm text-slate-300">{p}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Key Insights */}
      <div>
        <h2 className="text-sm font-semibold text-white mb-2 flex items-center gap-2">
          <Lightbulb size={14} className="text-amber-400" /> Insights clave
        </h2>
        <div className="space-y-2">
          {strategy.keyInsights.map((insight, i) => (
            <div key={i} className="flex items-start gap-3 bg-amber-400/5 border border-amber-400/20 rounded-xl px-4 py-3">
              <span className="text-amber-400 text-xs mt-0.5">→</span>
              <p className="text-sm text-slate-300">{insight}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Content Plan */}
      <div>
        <h2 className="text-sm font-semibold text-white mb-3">Plan de contenido</h2>
        <div className="space-y-2">
          {strategy.contentPlan.map((item, i) => {
            const { label, color, Icon } = PLATFORM_CONFIG[item.platform]
            const TypeIcon = TYPE_ICONS[item.type]
            return (
              <Card key={i} className="bg-slate-900 border-slate-800">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2">
                      <span className={`flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded-full ${color}`}>
                        <Icon size={10} /> {label}
                      </span>
                      <span className="flex items-center gap-1 text-[10px] text-slate-500">
                        <TypeIcon size={10} /> {item.type}
                      </span>
                    </div>
                    {item.scheduledFor && (
                      <span className="text-[10px] text-slate-600 shrink-0">{item.scheduledFor}</span>
                    )}
                  </div>
                  <p className="text-sm font-medium text-white leading-snug">{item.topic}</p>
                  <p className="text-xs text-slate-500 mt-1 italic">&ldquo;{item.hook}&rdquo;</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </div>
  )
}
