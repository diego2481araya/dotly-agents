"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { LayoutDashboard, Bot, TrendingUp, Users, DollarSign, LogOut, GitBranch } from "lucide-react"
import { cn } from "@/lib/utils"
import { createClient } from "@/lib/supabase/client"

/* DA Logo — hub-and-satellites glyph from Brand Book */
function DotlyGlyph({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" fill="none">
      {/* connection lines */}
      <line x1="32" y1="32" x2="32" y2="12"  stroke="#3A3A4A" strokeWidth="1.5"/>
      <line x1="32" y1="32" x2="52" y2="32"  stroke="#3A3A4A" strokeWidth="1.5"/>
      <line x1="32" y1="32" x2="32" y2="52"  stroke="#3A3A4A" strokeWidth="1.5"/>
      <line x1="32" y1="32" x2="12" y2="32"  stroke="#3A3A4A" strokeWidth="1.5"/>
      {/* center — violet hub */}
      <circle cx="32" cy="32" r="9" fill="#7C6BFF"/>
      {/* satellite agents */}
      <circle cx="32" cy="9"  r="3.5" fill="#FAFAFA"/>
      <circle cx="55" cy="32" r="3.5" fill="#FAFAFA"/>
      <circle cx="32" cy="55" r="3.5" fill="#FAFAFA"/>
      <circle cx="9"  cy="32" r="3.5" fill="#FAFAFA"/>
    </svg>
  )
}

const navItems = [
  { href: "/dashboard",          label: "Inicio",     icon: LayoutDashboard },
  { href: "/dashboard/agents",   label: "Agentes",    icon: Bot },
  { href: "/dashboard/pipeline", label: "Pipeline",   icon: GitBranch },
  { href: "/dashboard/strategy", label: "Estrategia", icon: TrendingUp },
  { href: "/dashboard/sales",    label: "Ventas",     icon: Users },
  { href: "/dashboard/finance",  label: "Finanzas",   icon: DollarSign },
]

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const supabase = createClient()

  async function handleSignOut() {
    await supabase.auth.signOut()
    router.push("/login")
    router.refresh()
  }

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ background: "var(--da-bg)" }}
    >
      {/* ── Top bar ── */}
      <header
        className="sticky top-0 z-50 px-4 py-3 flex items-center justify-between border-b"
        style={{
          background: "var(--da-bg-elevated)",
          borderColor: "var(--da-border)",
        }}
      >
        <Link href="/dashboard" className="flex items-center gap-2.5">
          <DotlyGlyph size={28} />
          <span
            className="font-display font-black tracking-tight text-[15px]"
            style={{ color: "var(--da-text)", fontFamily: "var(--da-font-display)", fontWeight: 900, letterSpacing: "-0.04em" }}
          >
            DOTLY<span style={{ color: "var(--da-violet)" }}>AGENTS</span>
          </span>
        </Link>

        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium"
            style={{
              background: "rgba(43,217,166,.12)",
              color: "var(--da-mint)",
              fontFamily: "var(--da-font-mono)",
              fontSize: "11px",
              letterSpacing: "0.04em",
            }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full animate-pulse"
              style={{ background: "var(--da-mint)" }}
            />
            LIVE
          </div>
          <button
            onClick={handleSignOut}
            title="Cerrar sesión"
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "var(--da-text-4)",
              display: "flex",
              padding: "4px",
              borderRadius: "6px",
              transition: "color 150ms ease",
            }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.color = "var(--da-coral)")}
            onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.color = "var(--da-text-4)")}
          >
            <LogOut size={16} />
          </button>
        </div>
      </header>

      {/* ── Body: sidebar + content ── */}
      <div className="flex flex-1 overflow-hidden">

        {/* Desktop sidebar */}
        <aside
          className="hidden lg:flex flex-col w-56 border-r shrink-0"
          style={{
            background: "var(--da-bg-elevated)",
            borderColor: "var(--da-border)",
            height: "calc(100vh - 56px)",
            position: "sticky",
            top: "56px",
            overflowY: "auto",
          }}
        >
          <nav className="p-3 flex flex-col gap-0.5 flex-1">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all"
                  style={{
                    color: isActive ? "var(--da-violet)" : "var(--da-text-3)",
                    background: isActive ? "rgba(124,107,255,.10)" : "transparent",
                    fontFamily: "var(--da-font-ui)",
                    fontSize: "13.5px",
                    fontWeight: isActive ? 600 : 400,
                  }}
                >
                  <Icon size={17} />
                  {item.label}
                </Link>
              )
            })}
          </nav>
          <div className="p-3 border-t" style={{ borderColor: "var(--da-border)" }}>
            <button
              onClick={handleSignOut}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl w-full transition-all"
              style={{
                fontFamily: "var(--da-font-ui)",
                fontSize: "13.5px",
                color: "var(--da-text-4)",
                background: "transparent",
              }}
              onMouseEnter={e => (e.currentTarget.style.color = "var(--da-coral)")}
              onMouseLeave={e => (e.currentTarget.style.color = "var(--da-text-4)")}
            >
              <LogOut size={17} /> Cerrar sesión
            </button>
          </div>
        </aside>

        {/* Main content */}
        <main className="flex-1 overflow-y-auto pb-20 lg:pb-0">
          {children}
        </main>
      </div>

      {/* ── Mobile bottom nav ── */}
      <nav
        className="lg:hidden fixed bottom-0 left-0 right-0 z-50 border-t px-1 py-1.5"
        style={{
          background: "var(--da-bg-elevated)",
          borderColor: "var(--da-border)",
        }}
      >
        <div className="flex items-center justify-around max-w-lg mx-auto">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className="flex flex-col items-center gap-0.5 px-2 py-1.5 rounded-xl transition-all"
                style={{
                  color: isActive ? "var(--da-violet)" : "var(--da-text-4)",
                  background: isActive ? "rgba(124,107,255,.10)" : "transparent",
                }}
              >
                <Icon size={18} />
                <span
                  style={{
                    fontSize: "9px",
                    fontFamily: "var(--da-font-mono)",
                    letterSpacing: "0.04em",
                    textTransform: "uppercase",
                  }}
                >
                  {item.label}
                </span>
              </Link>
            )
          })}
        </div>
      </nav>
    </div>
  )
}
