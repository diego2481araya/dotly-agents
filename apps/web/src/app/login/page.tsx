"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { Eye, EyeOff, Loader2 } from "lucide-react"
import Link from "next/link"

function DotlyGlyph({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <line x1="32" y1="32" x2="32" y2="12" stroke="#3A3A4A" strokeWidth="1.5" />
      <line x1="32" y1="32" x2="52" y2="32" stroke="#3A3A4A" strokeWidth="1.5" />
      <line x1="32" y1="32" x2="32" y2="52" stroke="#3A3A4A" strokeWidth="1.5" />
      <line x1="32" y1="32" x2="12" y2="32" stroke="#3A3A4A" strokeWidth="1.5" />
      <circle cx="32" cy="32" r="9" fill="#7C6BFF" />
      <circle cx="32" cy="9" r="3.5" fill="#FAFAFA" />
      <circle cx="55" cy="32" r="3.5" fill="#FAFAFA" />
      <circle cx="32" cy="55" r="3.5" fill="#FAFAFA" />
      <circle cx="9" cy="32" r="3.5" fill="#FAFAFA" />
    </svg>
  )
}

type Tab = "login" | "register"

export default function LoginPage() {
  const router = useRouter()
  const supabase = createClient()

  const [tab, setTab] = useState<Tab>("login")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [name, setName] = useState("")
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    setError(""); setLoading(true)
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    setLoading(false)
    if (error) { setError(error.message); return }
    router.push("/dashboard")
    router.refresh()
  }

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault()
    setError(""); setLoading(true)
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: name },
        emailRedirectTo: `${window.location.origin}/auth/callback?type=signup`,
      },
    })
    setLoading(false)
    if (error) { setError(error.message); return }
    setSuccess("Revisa tu correo para confirmar tu cuenta.")
  }

  const inputStyle: React.CSSProperties = {
    width: "100%",
    background: "var(--da-bg-input)",
    border: "1px solid var(--da-border)",
    borderRadius: "10px",
    color: "var(--da-text)",
    fontFamily: "var(--da-font-ui)",
    fontSize: "14px",
    padding: "11px 14px",
    outline: "none",
    transition: "border-color 150ms ease",
  }

  const labelStyle: React.CSSProperties = {
    display: "block",
    fontFamily: "var(--da-font-mono)",
    fontSize: "10.5px",
    letterSpacing: "0.14em",
    textTransform: "uppercase",
    color: "var(--da-text-3)",
    marginBottom: "6px",
  }

  return (
    <div
      style={{
        minHeight: "100dvh",
        background: "var(--da-bg)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px 16px",
      }}
    >
      {/* Logo */}
      <div style={{ textAlign: "center", marginBottom: "32px" }}>
        <div style={{ display: "flex", justifyContent: "center", marginBottom: "12px" }}>
          <DotlyGlyph size={48} />
        </div>
        <p
          style={{
            fontFamily: "var(--da-font-display)",
            fontWeight: 900,
            fontSize: "22px",
            letterSpacing: "-0.04em",
            color: "var(--da-text)",
          }}
        >
          DOTLY<span style={{ color: "var(--da-violet)" }}>AGENTS</span>
        </p>
        <p style={{ fontFamily: "var(--da-font-ui)", fontSize: "13px", color: "var(--da-text-3)", marginTop: "4px" }}>
          Tu co-fundador con IA
        </p>
      </div>

      {/* Card */}
      <div
        style={{
          width: "100%",
          maxWidth: "400px",
          background: "var(--da-bg-card)",
          border: "1px solid var(--da-border)",
          borderRadius: "16px",
          padding: "28px 24px",
        }}
      >
        {/* Tab switcher */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "4px",
            background: "var(--da-bg-input)",
            borderRadius: "10px",
            padding: "4px",
            marginBottom: "24px",
          }}
        >
          {(["login", "register"] as Tab[]).map((t) => (
            <button
              key={t}
              onClick={() => { setTab(t); setError(""); setSuccess("") }}
              style={{
                padding: "8px",
                borderRadius: "7px",
                border: "none",
                cursor: "pointer",
                fontFamily: "var(--da-font-mono)",
                fontSize: "11px",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                transition: "all 150ms ease",
                background: tab === t ? "var(--da-violet)" : "transparent",
                color: tab === t ? "#fff" : "var(--da-text-3)",
                fontWeight: tab === t ? 700 : 400,
              }}
            >
              {t === "login" ? "Iniciar sesión" : "Crear cuenta"}
            </button>
          ))}
        </div>

        {success ? (
          <div
            style={{
              background: "rgba(43,217,166,.1)",
              border: "1px solid rgba(43,217,166,.3)",
              borderRadius: "10px",
              padding: "14px 16px",
              color: "var(--da-mint)",
              fontFamily: "var(--da-font-ui)",
              fontSize: "13.5px",
              textAlign: "center",
            }}
          >
            {success}
          </div>
        ) : (
          <form onSubmit={tab === "login" ? handleLogin : handleRegister}>
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {tab === "register" && (
                <div>
                  <label style={labelStyle}>Nombre completo</label>
                  <input
                    type="text"
                    placeholder="Tu nombre"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    style={inputStyle}
                    onFocus={(e) => (e.target.style.borderColor = "var(--da-violet)")}
                    onBlur={(e) => (e.target.style.borderColor = "var(--da-border)")}
                  />
                </div>
              )}

              <div>
                <label style={labelStyle}>Correo electrónico</label>
                <input
                  type="email"
                  placeholder="hola@tuempresa.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  style={inputStyle}
                  onFocus={(e) => (e.target.style.borderColor = "var(--da-violet)")}
                  onBlur={(e) => (e.target.style.borderColor = "var(--da-border)")}
                />
              </div>

              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "6px" }}>
                  <label style={{ ...labelStyle, marginBottom: 0 }}>Contraseña</label>
                  {tab === "login" && (
                    <Link
                      href="/reset-password"
                      style={{
                        fontFamily: "var(--da-font-mono)",
                        fontSize: "10.5px",
                        color: "var(--da-violet)",
                        textDecoration: "none",
                        letterSpacing: "0.04em",
                      }}
                    >
                      ¿Olvidaste?
                    </Link>
                  )}
                </div>
                <div style={{ position: "relative" }}>
                  <input
                    type={showPass ? "text" : "password"}
                    placeholder={tab === "register" ? "Mínimo 8 caracteres" : "Tu contraseña"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    minLength={tab === "register" ? 8 : undefined}
                    style={{ ...inputStyle, paddingRight: "44px" }}
                    onFocus={(e) => (e.target.style.borderColor = "var(--da-violet)")}
                    onBlur={(e) => (e.target.style.borderColor = "var(--da-border)")}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass(!showPass)}
                    style={{
                      position: "absolute",
                      right: "12px",
                      top: "50%",
                      transform: "translateY(-50%)",
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      color: "var(--da-text-3)",
                      display: "flex",
                      padding: 0,
                    }}
                  >
                    {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {error && (
                <p
                  style={{
                    fontFamily: "var(--da-font-ui)",
                    fontSize: "13px",
                    color: "var(--da-coral)",
                    background: "rgba(255,107,91,.08)",
                    border: "1px solid rgba(255,107,91,.2)",
                    borderRadius: "8px",
                    padding: "10px 12px",
                  }}
                >
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                style={{
                  width: "100%",
                  padding: "12px",
                  background: loading ? "rgba(124,107,255,.5)" : "var(--da-violet)",
                  color: "#fff",
                  border: "none",
                  borderRadius: "10px",
                  fontFamily: "var(--da-font-display)",
                  fontWeight: 700,
                  fontSize: "14px",
                  letterSpacing: "-0.01em",
                  cursor: loading ? "not-allowed" : "pointer",
                  transition: "background 150ms ease",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px",
                  marginTop: "4px",
                }}
              >
                {loading && <Loader2 size={15} style={{ animation: "spin 1s linear infinite" }} />}
                {tab === "login" ? "Entrar" : "Crear cuenta"}
              </button>
            </div>
          </form>
        )}
      </div>

      <p
        style={{
          marginTop: "20px",
          fontFamily: "var(--da-font-ui)",
          fontSize: "12px",
          color: "var(--da-text-4)",
          textAlign: "center",
        }}
      >
        Al continuar aceptas los{" "}
        <span style={{ color: "var(--da-text-3)" }}>Términos de Servicio</span>
        {" "}y la{" "}
        <span style={{ color: "var(--da-text-3)" }}>Política de Privacidad</span>
      </p>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        input::placeholder { color: var(--da-text-4); }
        input:-webkit-autofill {
          -webkit-box-shadow: 0 0 0 1000px var(--da-bg-input) inset !important;
          -webkit-text-fill-color: var(--da-text) !important;
        }
      `}</style>
    </div>
  )
}
