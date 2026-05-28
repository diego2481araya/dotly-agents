"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { Loader2, Building2, Globe, ChevronRight } from "lucide-react"

const STEPS = ["Negocio", "Ubicación", "Listo"]

const COUNTRIES = [
  { code: "CR", name: "Costa Rica", currency: "CRC" },
  { code: "MX", name: "México", currency: "MXN" },
  { code: "CO", name: "Colombia", currency: "COP" },
  { code: "AR", name: "Argentina", currency: "ARS" },
  { code: "CL", name: "Chile", currency: "CLP" },
  { code: "PE", name: "Perú", currency: "PEN" },
  { code: "EC", name: "Ecuador", currency: "USD" },
  { code: "UY", name: "Uruguay", currency: "UYU" },
  { code: "PA", name: "Panamá", currency: "USD" },
  { code: "US", name: "Estados Unidos", currency: "USD" },
  { code: "ES", name: "España", currency: "EUR" },
]

export default function OnboardingPage() {
  const router = useRouter()
  const supabase = createClient()

  const [step, setStep] = useState(0)
  const [businessName, setBusinessName] = useState("")
  const [country, setCountry] = useState("CR")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const selectedCountry = COUNTRIES.find((c) => c.code === country) || COUNTRIES[0]

  async function handleFinish() {
    setError(""); setLoading(true)

    const { data: { user } } = await supabase.auth.getUser()
    if (!user) { router.push("/login"); return }

    const { error } = await supabase
      .from("profiles")
      .update({
        business_name: businessName,
        country,
        currency: selectedCountry.currency,
        onboarded_at: new Date().toISOString(),
      })
      .eq("id", user.id)

    setLoading(false)
    if (error) { setError(error.message); return }
    router.push("/dashboard")
    router.refresh()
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
      <div style={{ width: "100%", maxWidth: "420px" }}>
        {/* Progress */}
        <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "28px", justifyContent: "center" }}>
          {STEPS.map((s, i) => (
            <div key={s} style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <div
                  style={{
                    width: "24px",
                    height: "24px",
                    borderRadius: "50%",
                    background: i <= step ? "var(--da-violet)" : "var(--da-bg-input)",
                    border: `1px solid ${i <= step ? "var(--da-violet)" : "var(--da-border)"}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "var(--da-font-mono)",
                    fontSize: "10px",
                    color: i <= step ? "#fff" : "var(--da-text-4)",
                    fontWeight: 700,
                    transition: "all 250ms ease",
                    flexShrink: 0,
                  }}
                >
                  {i < step ? "✓" : i + 1}
                </div>
                <span
                  style={{
                    fontFamily: "var(--da-font-mono)",
                    fontSize: "10px",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: i <= step ? "var(--da-text-2)" : "var(--da-text-4)",
                  }}
                >
                  {s}
                </span>
              </div>
              {i < STEPS.length - 1 && (
                <div style={{ width: "20px", height: "1px", background: i < step ? "var(--da-violet)" : "var(--da-border)" }} />
              )}
            </div>
          ))}
        </div>

        <div
          style={{
            background: "var(--da-bg-card)",
            border: "1px solid var(--da-border)",
            borderRadius: "16px",
            padding: "28px 24px",
          }}
        >
          {/* Step 0 — Negocio */}
          {step === 0 && (
            <>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "20px" }}>
                <div
                  style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "10px",
                    background: "rgba(124,107,255,.12)",
                    border: "1px solid rgba(124,107,255,.2)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <Building2 size={18} style={{ color: "var(--da-violet)" }} />
                </div>
                <div>
                  <h1
                    style={{
                      fontFamily: "var(--da-font-display)",
                      fontWeight: 900,
                      fontSize: "18px",
                      letterSpacing: "-0.03em",
                      color: "var(--da-text)",
                    }}
                  >
                    ¿Cómo se llama tu negocio?
                  </h1>
                  <p style={{ fontFamily: "var(--da-font-ui)", fontSize: "12.5px", color: "var(--da-text-3)" }}>
                    Así te llamaremos en el dashboard
                  </p>
                </div>
              </div>

              <div style={{ marginBottom: "20px" }}>
                <label style={labelStyle}>Nombre del negocio</label>
                <input
                  type="text"
                  placeholder="Ej: Carrocería La Uruca"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  autoFocus
                  style={inputStyle}
                  onFocus={(e) => (e.target.style.borderColor = "var(--da-violet)")}
                  onBlur={(e) => (e.target.style.borderColor = "var(--da-border)")}
                  onKeyDown={(e) => e.key === "Enter" && businessName.trim() && setStep(1)}
                />
              </div>

              <button
                onClick={() => businessName.trim() && setStep(1)}
                disabled={!businessName.trim()}
                style={{
                  width: "100%",
                  padding: "12px",
                  background: businessName.trim() ? "var(--da-violet)" : "rgba(124,107,255,.3)",
                  color: "#fff",
                  border: "none",
                  borderRadius: "10px",
                  fontFamily: "var(--da-font-display)",
                  fontWeight: 700,
                  fontSize: "14px",
                  cursor: businessName.trim() ? "pointer" : "not-allowed",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "6px",
                  transition: "background 150ms ease",
                }}
              >
                Continuar <ChevronRight size={16} />
              </button>
            </>
          )}

          {/* Step 1 — Ubicación */}
          {step === 1 && (
            <>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "20px" }}>
                <div
                  style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "10px",
                    background: "rgba(92,196,245,.12)",
                    border: "1px solid rgba(92,196,245,.2)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <Globe size={18} style={{ color: "var(--da-sky)" }} />
                </div>
                <div>
                  <h1
                    style={{
                      fontFamily: "var(--da-font-display)",
                      fontWeight: 900,
                      fontSize: "18px",
                      letterSpacing: "-0.03em",
                      color: "var(--da-text)",
                    }}
                  >
                    ¿Desde dónde operas?
                  </h1>
                  <p style={{ fontFamily: "var(--da-font-ui)", fontSize: "12.5px", color: "var(--da-text-3)" }}>
                    Usamos esto para moneda y zona horaria
                  </p>
                </div>
              </div>

              <div style={{ marginBottom: "20px" }}>
                <label style={labelStyle}>País</label>
                <select
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  style={{
                    ...inputStyle,
                    cursor: "pointer",
                    appearance: "none",
                    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%237A7F92' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")`,
                    backgroundRepeat: "no-repeat",
                    backgroundPosition: "right 14px center",
                    paddingRight: "40px",
                  }}
                >
                  {COUNTRIES.map((c) => (
                    <option key={c.code} value={c.code} style={{ background: "#1C1C28" }}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Currency badge */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "10px 14px",
                  background: "var(--da-bg-input)",
                  border: "1px solid var(--da-border)",
                  borderRadius: "10px",
                  marginBottom: "20px",
                }}
              >
                <span style={{ fontFamily: "var(--da-font-mono)", fontSize: "11px", color: "var(--da-text-3)", letterSpacing: "0.1em" }}>
                  MONEDA
                </span>
                <span
                  style={{
                    fontFamily: "var(--da-font-mono)",
                    fontSize: "12px",
                    fontWeight: 700,
                    color: "var(--da-sky)",
                    background: "rgba(92,196,245,.12)",
                    padding: "2px 8px",
                    borderRadius: "6px",
                  }}
                >
                  {selectedCountry.currency}
                </span>
              </div>

              <div style={{ display: "flex", gap: "8px" }}>
                <button
                  onClick={() => setStep(0)}
                  style={{
                    flex: 1,
                    padding: "12px",
                    background: "var(--da-bg-input)",
                    color: "var(--da-text-3)",
                    border: "1px solid var(--da-border)",
                    borderRadius: "10px",
                    fontFamily: "var(--da-font-display)",
                    fontWeight: 600,
                    fontSize: "14px",
                    cursor: "pointer",
                  }}
                >
                  Atrás
                </button>
                <button
                  onClick={() => setStep(2)}
                  style={{
                    flex: 2,
                    padding: "12px",
                    background: "var(--da-violet)",
                    color: "#fff",
                    border: "none",
                    borderRadius: "10px",
                    fontFamily: "var(--da-font-display)",
                    fontWeight: 700,
                    fontSize: "14px",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "6px",
                  }}
                >
                  Continuar <ChevronRight size={16} />
                </button>
              </div>
            </>
          )}

          {/* Step 2 — Listo */}
          {step === 2 && (
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: "40px", marginBottom: "12px" }}>🚀</div>
              <h1
                style={{
                  fontFamily: "var(--da-font-display)",
                  fontWeight: 900,
                  fontSize: "20px",
                  letterSpacing: "-0.03em",
                  color: "var(--da-text)",
                  marginBottom: "8px",
                }}
              >
                Todo listo, {businessName}
              </h1>
              <p
                style={{
                  fontFamily: "var(--da-font-ui)",
                  fontSize: "13.5px",
                  color: "var(--da-text-3)",
                  lineHeight: 1.55,
                  marginBottom: "24px",
                }}
              >
                Tu co-fundador IA está listo para trabajar contigo. Tus agentes, estrategias y datos en un solo lugar.
              </p>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "8px",
                  marginBottom: "24px",
                  textAlign: "left",
                }}
              >
                {[
                  { label: "25 agentes de IA", color: "var(--da-violet)" },
                  { label: `Moneda: ${selectedCountry.currency} (${selectedCountry.name})`, color: "var(--da-sky)" },
                  { label: "WhatsApp bot activable", color: "var(--da-mint)" },
                  { label: "Estrategia semanal automatizada", color: "var(--da-amber)" },
                ].map((item) => (
                  <div key={item.label} style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: item.color, flexShrink: 0 }} />
                    <span style={{ fontFamily: "var(--da-font-ui)", fontSize: "13.5px", color: "var(--da-text-2)" }}>
                      {item.label}
                    </span>
                  </div>
                ))}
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
                onClick={handleFinish}
                disabled={loading}
                style={{
                  width: "100%",
                  padding: "13px",
                  background: loading ? "rgba(124,107,255,.5)" : "var(--da-violet)",
                  color: "#fff",
                  border: "none",
                  borderRadius: "10px",
                  fontFamily: "var(--da-font-display)",
                  fontWeight: 800,
                  fontSize: "15px",
                  letterSpacing: "-0.01em",
                  cursor: loading ? "not-allowed" : "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px",
                  transition: "background 150ms ease",
                }}
              >
                {loading && <Loader2 size={16} style={{ animation: "spin 1s linear infinite" }} />}
                Ir a mi dashboard
              </button>
            </div>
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
        select option { background: #1C1C28; color: #FAFAFA; }
      `}</style>
    </div>
  )
}
