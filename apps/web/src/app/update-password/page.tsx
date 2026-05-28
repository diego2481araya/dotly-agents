"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { Eye, EyeOff, Loader2, ShieldCheck } from "lucide-react"

export default function UpdatePasswordPage() {
  const router = useRouter()
  const supabase = createClient()

  const [password, setPassword] = useState("")
  const [confirm, setConfirm] = useState("")
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [done, setDone] = useState(false)

  async function handleUpdate(e: React.FormEvent) {
    e.preventDefault()
    setError("")

    if (password !== confirm) {
      setError("Las contraseñas no coinciden.")
      return
    }
    if (password.length < 8) {
      setError("La contraseña debe tener al menos 8 caracteres.")
      return
    }

    setLoading(true)
    const { error } = await supabase.auth.updateUser({ password })
    setLoading(false)

    if (error) { setError(error.message); return }
    setDone(true)
    setTimeout(() => router.push("/dashboard"), 2000)
  }

  const inputStyle: React.CSSProperties = {
    width: "100%",
    background: "var(--da-bg-input)",
    border: "1px solid var(--da-border)",
    borderRadius: "10px",
    color: "var(--da-text)",
    fontFamily: "var(--da-font-ui)",
    fontSize: "14px",
    padding: "11px 44px 11px 14px",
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

  const strength = password.length === 0 ? 0
    : password.length < 8 ? 1
    : password.length < 12 ? 2
    : 3

  const strengthColors = ["#3A3A4A", "#FF6B5B", "#F5B945", "#2BD9A6"]
  const strengthLabels = ["", "Débil", "Aceptable", "Fuerte"]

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
        <div
          style={{
            background: "var(--da-bg-card)",
            border: "1px solid var(--da-border)",
            borderRadius: "16px",
            padding: "28px 24px",
          }}
        >
          {done ? (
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
                <ShieldCheck size={24} style={{ color: "var(--da-mint)" }} />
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
                Contraseña actualizada
              </p>
              <p style={{ fontFamily: "var(--da-font-ui)", fontSize: "13.5px", color: "var(--da-text-3)" }}>
                Redirigiendo a tu dashboard...
              </p>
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
                Nueva contraseña
              </h1>
              <p style={{ fontFamily: "var(--da-font-ui)", fontSize: "13.5px", color: "var(--da-text-3)", marginBottom: "24px" }}>
                Elige una contraseña segura para tu cuenta.
              </p>

              <form onSubmit={handleUpdate}>
                <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                  <div>
                    <label style={labelStyle}>Nueva contraseña</label>
                    <div style={{ position: "relative" }}>
                      <input
                        type={showPass ? "text" : "password"}
                        placeholder="Mínimo 8 caracteres"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        style={inputStyle}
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

                    {/* Strength bar */}
                    {password.length > 0 && (
                      <div style={{ marginTop: "8px" }}>
                        <div style={{ display: "flex", gap: "4px", marginBottom: "4px" }}>
                          {[1, 2, 3].map((lvl) => (
                            <div
                              key={lvl}
                              style={{
                                flex: 1,
                                height: "3px",
                                borderRadius: "9999px",
                                background: strength >= lvl ? strengthColors[strength] : "var(--da-border)",
                                transition: "background 200ms ease",
                              }}
                            />
                          ))}
                        </div>
                        <p
                          style={{
                            fontFamily: "var(--da-font-mono)",
                            fontSize: "10px",
                            letterSpacing: "0.1em",
                            color: strengthColors[strength],
                          }}
                        >
                          {strengthLabels[strength]}
                        </p>
                      </div>
                    )}
                  </div>

                  <div>
                    <label style={labelStyle}>Confirmar contraseña</label>
                    <div style={{ position: "relative" }}>
                      <input
                        type={showPass ? "text" : "password"}
                        placeholder="Repite la contraseña"
                        value={confirm}
                        onChange={(e) => setConfirm(e.target.value)}
                        required
                        style={{
                          ...inputStyle,
                          borderColor: confirm && confirm !== password ? "var(--da-coral)" : "var(--da-border)",
                        }}
                        onFocus={(e) => (e.target.style.borderColor = confirm && confirm !== password ? "var(--da-coral)" : "var(--da-violet)")}
                        onBlur={(e) => (e.target.style.borderColor = confirm && confirm !== password ? "var(--da-coral)" : "var(--da-border)")}
                      />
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
                    Guardar contraseña
                  </button>
                </div>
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
