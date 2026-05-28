"use client"

import { useState } from "react"
import { MessageSquare, Wifi, WifiOff, QrCode, Phone, Bot, Users, ToggleLeft, ToggleRight, Copy, Check } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

type Channel = "A" | "B"

interface Message {
  id: string
  from: string
  text: string
  time: string
  channel: Channel
}

const MOCK_MESSAGES: Message[] = [
  { id: "1", from: "+506 8888 1234", text: "¿Cuánto cuesta el parabrisas del Corolla 2020?", time: "Hace 5 min", channel: "B" },
  { id: "2", from: "+506 7777 5678", text: "Quiero una cita para revisión de frenos", time: "Hace 23 min", channel: "B" },
  { id: "3", from: "+506 6666 9012", text: "Hola, ¿tienen repuestos Toyota en stock?", time: "Hace 1h", channel: "B" },
]

const SETUP_STEPS = [
  "Tener Node.js instalado (v18+)",
  "Asegúrate de tener ANTHROPIC_API_KEY en agents/.env",
  "Abre una terminal en ~/Desktop/co-so/whatsapp/baileys",
  'Ejecuta: node index.js',
  "Escanea el QR que aparece con tu WhatsApp",
  "El bot queda activo y responde con Claude IA",
]

export default function WhatsAppPage() {
  const [connected, setConnected] = useState(false)
  const [channel, setChannel] = useState<Channel>("B")
  const [copied, setCopied] = useState(false)

  function copyCommand() {
    navigator.clipboard.writeText("cd ~/Desktop/co-so/whatsapp/baileys && node index.js")
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="px-4 py-6 space-y-5 max-w-md mx-auto">
      <div>
        <h1 className="text-xl font-bold text-white flex items-center gap-2">
          <MessageSquare size={20} className="text-green-400" />
          WhatsApp Hub
        </h1>
        <p className="text-slate-400 text-sm mt-0.5">Bot IA conectado via Baileys + Claude</p>
      </div>

      {/* Connection status */}
      <Card className={`border ${connected ? "bg-emerald-400/5 border-emerald-400/30" : "bg-slate-900 border-slate-800"}`}>
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {connected ? (
                <Wifi size={20} className="text-emerald-400" />
              ) : (
                <WifiOff size={20} className="text-slate-500" />
              )}
              <div>
                <p className="text-sm font-medium text-white">
                  {connected ? "WhatsApp conectado" : "WhatsApp desconectado"}
                </p>
                <p className="text-xs text-slate-500">
                  {connected ? "Bot activo — respondiendo con Claude Haiku" : "Ejecuta node index.js para conectar"}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {connected && <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />}
              <Button
                size="sm"
                onClick={() => setConnected(!connected)}
                className={`h-7 text-xs ${connected ? "bg-red-600/20 text-red-400 border border-red-600/30 hover:bg-red-600/30" : "bg-emerald-600 hover:bg-emerald-700 text-white"}`}
              >
                {connected ? "Desconectar" : "Simular conexión"}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Channel toggle */}
      <div>
        <h2 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
          <Phone size={14} className="text-indigo-400" />
          Canal activo
        </h2>
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => setChannel("A")}
            className={`flex flex-col items-center gap-2 rounded-xl p-4 border transition-all ${channel === "A" ? "bg-indigo-600/10 border-indigo-600/50" : "bg-slate-900 border-slate-800"}`}
          >
            <Bot size={20} className={channel === "A" ? "text-indigo-400" : "text-slate-500"} />
            <div className="text-center">
              <p className={`text-sm font-medium ${channel === "A" ? "text-white" : "text-slate-400"}`}>Canal A</p>
              <p className="text-xs text-slate-500 mt-0.5">Tú ↔ tu co-piloto IA</p>
            </div>
            {channel === "A" && <Badge className="bg-indigo-600 text-white text-[10px]">Activo</Badge>}
          </button>
          <button
            onClick={() => setChannel("B")}
            className={`flex flex-col items-center gap-2 rounded-xl p-4 border transition-all ${channel === "B" ? "bg-green-600/10 border-green-600/50" : "bg-slate-900 border-slate-800"}`}
          >
            <Users size={20} className={channel === "B" ? "text-green-400" : "text-slate-500"} />
            <div className="text-center">
              <p className={`text-sm font-medium ${channel === "B" ? "text-white" : "text-slate-400"}`}>Canal B</p>
              <p className="text-xs text-slate-500 mt-0.5">Tus clientes ↔ bot</p>
            </div>
            {channel === "B" && <Badge className="bg-green-600 text-white text-[10px]">Activo</Badge>}
          </button>
        </div>
        <p className="text-xs text-slate-500 mt-2 text-center">
          {channel === "A"
            ? "Escríbele al bot desde tu propio WhatsApp como co-fundador"
            : "El bot responde a tus clientes automáticamente con Claude"}
        </p>
      </div>

      {/* Recent messages */}
      <div>
        <h2 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
          <MessageSquare size={14} className="text-green-400" />
          Conversaciones recientes
          {!connected && <span className="text-xs text-slate-600 font-normal">(ejemplo)</span>}
        </h2>
        <div className="space-y-2">
          {MOCK_MESSAGES.map((msg) => (
            <div key={msg.id} className="flex gap-3 bg-slate-900 border border-slate-800 rounded-xl px-4 py-3">
              <div className="w-8 h-8 rounded-full bg-green-400/10 flex items-center justify-center shrink-0">
                <Phone size={14} className="text-green-400" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-medium text-slate-400">{msg.from}</p>
                  <span className="text-[10px] text-slate-600 shrink-0">{msg.time}</span>
                </div>
                <p className="text-sm text-white mt-0.5 truncate">{msg.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Setup guide */}
      <div>
        <h2 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
          <QrCode size={14} className="text-indigo-400" />
          Cómo conectar el bot
        </h2>
        <Card className="bg-slate-900 border-slate-800">
          <CardContent className="p-4 space-y-3">
            {SETUP_STEPS.map((step, i) => (
              <div key={i} className="flex items-start gap-3">
                <span className="w-5 h-5 rounded-full bg-indigo-600/20 flex items-center justify-center text-[10px] font-bold text-indigo-400 shrink-0 mt-0.5">
                  {i + 1}
                </span>
                <p className="text-sm text-slate-300 leading-relaxed">{step}</p>
              </div>
            ))}
            <div className="mt-3 pt-3 border-t border-slate-800">
              <p className="text-xs text-slate-500 mb-2">Comando rápido:</p>
              <div className="flex items-center gap-2 bg-slate-800 rounded-lg px-3 py-2">
                <code className="text-xs text-emerald-400 flex-1 truncate">
                  cd ~/Desktop/co-so/whatsapp/baileys && node index.js
                </code>
                <button onClick={copyCommand} className="shrink-0">
                  {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} className="text-slate-500 hover:text-slate-300" />}
                </button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
