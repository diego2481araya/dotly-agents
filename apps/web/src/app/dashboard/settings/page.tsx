"use client"

import { useState, useEffect } from "react"
import { Settings, Check, Link2, Unlink, Eye, EyeOff } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { setDotlyCredentials, getDotlyCredentials, isDotlyConnected, apiFetch } from "@/lib/api"

export default function SettingsPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPass, setShowPass] = useState(false)
  const [connected, setConnected] = useState(false)
  const [testing, setTesting] = useState(false)
  const [result, setResult] = useState<"ok" | "error" | null>(null)
  const [businessName, setBusinessName] = useState("")

  useEffect(() => {
    const creds = getDotlyCredentials()
    setEmail(creds.email)
    setPassword(creds.password)
    setConnected(isDotlyConnected())
  }, [])

  async function connect() {
    if (!email || !password) return
    setTesting(true)
    setResult(null)
    setDotlyCredentials(email, password)
    try {
      const snap = await apiFetch<{ business?: { name?: string } }>("/dotly/snapshot")
      setBusinessName(snap?.business?.name || "")
      setConnected(true)
      setResult("ok")
    } catch {
      setResult("error")
      setConnected(false)
    } finally {
      setTesting(false)
    }
  }

  function disconnect() {
    localStorage.removeItem("dotly_email")
    localStorage.removeItem("dotly_password")
    setEmail("")
    setPassword("")
    setConnected(false)
    setResult(null)
    setBusinessName("")
  }

  return (
    <div className="px-4 py-6 space-y-5 max-w-md mx-auto">
      <div>
        <h1 className="text-xl font-bold text-white flex items-center gap-2">
          <Settings size={20} className="text-slate-400" />
          Configuración
        </h1>
        <p className="text-slate-400 text-sm mt-0.5">Conecta tu cuenta de dot-ly</p>
      </div>

      {connected && (
        <div className="bg-emerald-400/10 border border-emerald-400/30 rounded-xl px-4 py-3 flex items-center gap-3">
          <Check size={16} className="text-emerald-400" />
          <div>
            <p className="text-sm font-medium text-emerald-300">dot-ly conectado</p>
            {businessName && <p className="text-xs text-emerald-400/70">{businessName}</p>}
          </div>
        </div>
      )}

      <Card className="bg-slate-900 border-slate-800">
        <CardContent className="p-4 space-y-4">
          <div className="flex items-center gap-2 mb-1">
            <Link2 size={14} className="text-indigo-400" />
            <h2 className="text-sm font-semibold text-white">Credenciales dot-ly</h2>
          </div>
          <div>
            <label className="text-xs text-slate-500 mb-1.5 block">Email de dot-ly</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="tu@email.com"
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-indigo-600"
            />
          </div>
          <div>
            <label className="text-xs text-slate-500 mb-1.5 block">Contraseña de dot-ly</label>
            <div className="relative">
              <input
                type={showPass ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 pr-10 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-indigo-600"
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
              >
                {showPass ? <EyeOff size={14} /> : <Eye size={14} />}
              </button>
            </div>
          </div>

          {result === "error" && (
            <p className="text-xs text-red-400 bg-red-400/10 border border-red-400/20 rounded-xl px-3 py-2">
              No se pudo conectar. Verifica tus credenciales y que la API esté corriendo (puerto 8000).
            </p>
          )}
          {result === "ok" && (
            <p className="text-xs text-emerald-400 bg-emerald-400/10 border border-emerald-400/20 rounded-xl px-3 py-2">
              Conexión exitosa — tus datos reales están disponibles en el dashboard.
            </p>
          )}

          <div className="flex gap-2">
            <Button
              onClick={connect}
              disabled={testing || !email || !password}
              className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white"
            >
              <Link2 size={14} className={`mr-2 ${testing ? "animate-pulse" : ""}`} />
              {testing ? "Conectando..." : "Conectar dot-ly"}
            </Button>
            {connected && (
              <Button
                onClick={disconnect}
                variant="outline"
                className="border-slate-700 text-slate-400 hover:text-red-400 hover:border-red-400/30"
              >
                <Unlink size={14} />
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      <Card className="bg-slate-900 border-slate-800">
        <CardContent className="p-4 space-y-2">
          <h2 className="text-sm font-semibold text-white mb-3">Links rápidos</h2>
          {[
            { label: "WhatsApp Hub", href: "/dashboard/whatsapp" },
            { label: "Meeting Agent", href: "/dashboard/meeting" },
            { label: "CFO Dashboard", href: "/dashboard/finance" },
          ].map((link) => (
            <a key={link.href} href={link.href} className="flex items-center justify-between bg-slate-800 hover:bg-slate-700 rounded-xl px-4 py-3 transition-colors group">
              <span className="text-sm text-slate-300 group-hover:text-white">{link.label}</span>
              <span className="text-slate-600 group-hover:text-slate-400">→</span>
            </a>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
