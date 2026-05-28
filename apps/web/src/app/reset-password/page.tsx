"use client"

import { useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { ArrowLeft, Loader2, Mail } from "lucide-react"
import Link from "next/link"

export default function ResetPasswordPage() {
  const supabase = createClient()
  const [email, setEmail] = useState("")
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState("")

  async function handleReset(e: React.FormEvent) {
    e.preventDefault()
    setError(""); setLoading(true)
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/auth/callback?type=recovery`,
    })
    setLoading(false)
    if (error) { setError(error.message); return }
    setSent(true)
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
      <div style={{ width: "100%", maxWidth: "400px" }}>
        <Link
          href="/login"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            color: "var(--da-text-3)",
            fontFamily: "var(--da-font-mono)",
            fontSize: "11px",
            letterSpacing: "0.08em",
            textDecoration: "none",
            marginBottom: "28px",
          }}
        >
          <ArrowLeft size={14} /> Volver
        </Link>

        <div
          style={{
            background: "var(--da-bg-card)",
            border: "1px solid var(--da-border)",
            borderRadius: "16px",
            padding: "28px 24px",
          }}
        >
          {sent ? (
            <div style={{ textAlign: "center" }}>
              <div
                style={{
                  width: "52px",
                  height: "52px",
                  borderRadius: "50%",
                  background: "rgba(43,217,166,.12)",
                  border: "1px solid rgba(43,217,166,.25)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 16px",
                }}
              >
                <Mail size={22} style={{ color: "var(--da-mint)" }} />
              </div>
              <p
                style={{
                  fontFamily: "var(--da-font-display)",
                  fontWeight: 800,
                  fontSize: "17px",
                  color: "var(--da-text)",
                  letterSpacing: "-0.02em",
                  marginBottom: "8px",
                }}
              >
                Revisa tu correo
              </p>
              <p style={{ fontFamily: "var(--da-font-ui)", fontSize: "13.5px", color: "var(--da-text-3)", lineHeight: 1.5 }}>
                Enviamos un enlace a{" "}
                <span style={{ color: "var(--da-text-2)" }}>{email}</span>.
                Úsalo para crear tu nueva contraseña.
              </p>
              <Link
                href="/login"
                style={{
                  display: "inline-block",
                  marginTop: "20px",
                  padding: "10px 24px",
                  background: "var(--da-violet)",
                  color: "#fff",
                  borderRadius: "10px",
                  fontFamily: "var(--da-font-display)",
                  fontWeight: 700,
                  fontSize: "13px",
                  textDecoration: "none",
                }}
              >
                Ir al inicio
              </Link>
            </div>
          ) : (
            <>
              <h1
                style={{
                  fontFamily: "var(--da-font-display)",
                  fontWeight: 900,
                  fontSize: "20px",
                  letterSpacing: "-0.03em",
                  color: "var(--da-text)",
                  marginBottom: "6px",
                }}
              >
                Restablecer contraseña
              </h1>
              <p style={{ fontFamily: "var(--da-font-ui)", fontSize: "13.5px", color: "var(--da-text-3)", marginBottom: "24px" }}>
                Te enviaremos un enlace para crear una nueva contraseña.
              </p>

              <form onSubmit={handleReset}>
                <div style={{ marginBottom: "16px" }}>
                  <label
                    style={{
                      display: "block",
                      fontFamily: "var(--da-font-mono)",
                      fontSize: "10.5px",
                      letterSpacing: "0.14em",
                      textTransform: "uppercase",
                      color: "var(--da-text-3)",
                      marginBottom: "6px",
                    }}
                  >
                    Correo electrónico
                  </label>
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
                      marginBottom: "16px",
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
                    cursor: loading ? "not-allowed" : "pointer",
                    transition: "background 150ms ease",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "8px",
                  }}
                >
                  {loading && <Loader2 size={15} style={{ animation: "spin 1s linear infinite" }} />}
                  Enviar enlace
                </button>
              </form>
            </>
          )}
        </div>
      </div>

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
