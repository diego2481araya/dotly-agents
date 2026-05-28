"use client"

import { useState } from "react"
import { Mic, FileText, CheckSquare, Mail, Clock, ChevronDown, ChevronUp, Zap, AlertCircle } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { apiFetch } from "@/lib/api"

interface ActionItem {
  task: string
  assignee?: string
  dueDate?: string
  priority?: "high" | "medium" | "low"
}

interface MeetingResult {
  title: string
  summary: string
  keyDecisions: string[]
  actionItems: ActionItem[]
  followUpNeeded: boolean
  nextMeetingDate?: string
  sentiment: "positive" | "neutral" | "negative"
}

const PRIORITY_COLORS = {
  high: "text-red-400 border-red-400/30",
  medium: "text-amber-400 border-amber-400/30",
  low: "text-slate-400 border-slate-700",
}

const SENTIMENT_CONFIG = {
  positive: { label: "Positiva", color: "text-emerald-400 bg-emerald-400/10" },
  neutral:  { label: "Neutral",  color: "text-slate-400 bg-slate-800" },
  negative: { label: "Tensa",    color: "text-red-400 bg-red-400/10" },
}

const PLACEHOLDER = `Ejemplo de transcript:

Diego: Hola María, gracias por conectarte. Quería revisar el proyecto de automatización.
María: Claro, hemos avanzado bien. El backend está al 70%.
Diego: Perfecto. ¿Cuándo podemos tener el MVP completo?
María: Estimamos que en 2 semanas, el 9 de junio.
Diego: Excelente. Yo me encargo de preparar la demo para el cliente.
María: Perfecto, yo termino el módulo de WhatsApp esta semana.
Diego: De acuerdo, hablamos el viernes para alinear.`

export default function MeetingPage() {
  const [transcript, setTranscript] = useState("")
  const [participants, setParticipants] = useState("")
  const [analyzing, setAnalyzing] = useState(false)
  const [result, setResult] = useState<MeetingResult | null>(null)
  const [error, setError] = useState("")
  const [showEmail, setShowEmail] = useState(false)
  const [generatingEmail, setGeneratingEmail] = useState(false)
  const [emailText, setEmailText] = useState("")
  const [recipient, setRecipient] = useState("")

  async function analyze() {
    if (!transcript.trim()) return
    setAnalyzing(true)
    setError("")
    setResult(null)
    try {
      const data = await apiFetch<MeetingResult>("/agents/meeting/analyze", {
        method: "POST",
        body: JSON.stringify({
          transcript,
          participants: participants.split(",").map(p => p.trim()).filter(Boolean),
          businessContext: "Emprendedor LATAM — startup en crecimiento",
          userId: "user",
        }),
      })
      setResult(data)
    } catch (e) {
      setError("No se pudo conectar con el backend. Asegúrate de que la API está corriendo en puerto 8000.")
    } finally {
      setAnalyzing(false)
    }
  }

  async function generateEmail() {
    if (!result) return
    setGeneratingEmail(true)
    try {
      const data = await apiFetch<{ email: string }>("/agents/meeting/followup-email", {
        method: "POST",
        body: JSON.stringify({
          meetingSummary: result,
          recipient: recipient || "El equipo",
          senderName: "Diego",
        }),
      })
      setEmailText(data.email)
      setShowEmail(true)
    } catch {
      setEmailText("Error generando email.")
    } finally {
      setGeneratingEmail(false)
    }
  }

  return (
    <div className="px-4 py-6 space-y-5 max-w-md mx-auto">
      <div>
        <h1 className="text-xl font-bold text-white flex items-center gap-2">
          <Mic size={20} className="text-violet-400" />
          Meeting Agent
        </h1>
        <p className="text-slate-400 text-sm mt-0.5">Convierte reuniones en action items con IA</p>
      </div>

      {/* Input */}
      <Card className="bg-slate-900 border-slate-800">
        <CardContent className="p-4 space-y-3">
          <div>
            <label className="text-xs text-slate-500 mb-1.5 block">Participantes (separados por coma)</label>
            <input
              type="text"
              value={participants}
              onChange={(e) => setParticipants(e.target.value)}
              placeholder="Diego, María, Carlos..."
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-indigo-600"
            />
          </div>
          <div>
            <label className="text-xs text-slate-500 mb-1.5 block">Transcript de la reunión</label>
            <textarea
              value={transcript}
              onChange={(e) => setTranscript(e.target.value)}
              placeholder={PLACEHOLDER}
              rows={8}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-indigo-600 resize-none leading-relaxed"
            />
          </div>
          {error && (
            <div className="flex items-start gap-2 text-red-400 text-xs bg-red-400/10 border border-red-400/20 rounded-xl px-3 py-2">
              <AlertCircle size={12} className="shrink-0 mt-0.5" />
              {error}
            </div>
          )}
          <Button
            onClick={analyze}
            disabled={analyzing || !transcript.trim()}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white"
          >
            <Zap size={14} className={`mr-2 ${analyzing ? "animate-pulse" : ""}`} />
            {analyzing ? "Analizando con Claude..." : "Analizar reunión"}
          </Button>
        </CardContent>
      </Card>

      {/* Results */}
      {result && (
        <div className="space-y-4">
          {/* Header */}
          <div className="flex items-start justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-white">{result.title}</h2>
              <div className="flex items-center gap-2 mt-1">
                <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${SENTIMENT_CONFIG[result.sentiment].color}`}>
                  {SENTIMENT_CONFIG[result.sentiment].label}
                </span>
                {result.followUpNeeded && (
                  <span className="text-[10px] font-medium px-2 py-0.5 rounded-full text-amber-400 bg-amber-400/10">
                    Requiere seguimiento
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Summary */}
          <Card className="bg-slate-900 border-slate-800">
            <CardContent className="p-4">
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2 flex items-center gap-1.5">
                <FileText size={10} /> Resumen ejecutivo
              </p>
              <p className="text-sm text-slate-300 leading-relaxed">{result.summary}</p>
              {result.nextMeetingDate && (
                <p className="text-xs text-slate-500 mt-2 flex items-center gap-1">
                  <Clock size={10} /> Próxima reunión: {result.nextMeetingDate}
                </p>
              )}
            </CardContent>
          </Card>

          {/* Key decisions */}
          {result.keyDecisions?.length > 0 && (
            <div>
              <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">Decisiones tomadas</h3>
              <div className="space-y-1.5">
                {result.keyDecisions.map((d, i) => (
                  <div key={i} className="flex items-start gap-2 bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5">
                    <span className="text-indigo-400 text-xs mt-0.5 shrink-0">✓</span>
                    <p className="text-sm text-slate-300">{d}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Action items */}
          {result.actionItems?.length > 0 && (
            <div>
              <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2 flex items-center gap-1.5">
                <CheckSquare size={10} /> Action items ({result.actionItems.length})
              </h3>
              <div className="space-y-2">
                {result.actionItems.map((item, i) => (
                  <div key={i} className="bg-slate-900 border border-slate-800 rounded-xl px-4 py-3">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-sm text-white leading-snug">{item.task}</p>
                      {item.priority && (
                        <Badge variant="outline" className={`text-[10px] shrink-0 ${PRIORITY_COLORS[item.priority] || PRIORITY_COLORS.low}`}>
                          {item.priority}
                        </Badge>
                      )}
                    </div>
                    <div className="flex items-center gap-3 mt-1.5">
                      {item.assignee && <span className="text-xs text-slate-500">👤 {item.assignee}</span>}
                      {item.dueDate && <span className="text-xs text-slate-500">📅 {item.dueDate}</span>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Follow-up email */}
          <div>
            <div className="mb-3">
              <label className="text-xs text-slate-500 mb-1.5 block">Destinatario del email</label>
              <input
                type="text"
                value={recipient}
                onChange={(e) => setRecipient(e.target.value)}
                placeholder="Nombre del destinatario"
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-indigo-600"
              />
            </div>
            <Button
              onClick={generateEmail}
              disabled={generatingEmail}
              variant="outline"
              className="w-full border-indigo-600/30 text-indigo-400 hover:bg-indigo-600/10"
            >
              <Mail size={14} className={`mr-2 ${generatingEmail ? "animate-pulse" : ""}`} />
              {generatingEmail ? "Generando email..." : "Generar email de seguimiento"}
            </Button>
          </div>

          {showEmail && emailText && (
            <Card className="bg-slate-900 border-indigo-600/30">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-xs font-semibold text-indigo-400 flex items-center gap-1.5">
                    <Mail size={10} /> Email generado
                  </p>
                  <button onClick={() => setShowEmail(!showEmail)} className="text-slate-500">
                    {showEmail ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                  </button>
                </div>
                <pre className="text-xs text-slate-300 whitespace-pre-wrap leading-relaxed font-sans">{emailText}</pre>
                <Button
                  size="sm"
                  className="w-full mt-3 bg-indigo-600 hover:bg-indigo-700 text-white text-xs h-7"
                  onClick={() => navigator.clipboard.writeText(emailText)}
                >
                  Copiar email
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      )}
    </div>
  )
}
