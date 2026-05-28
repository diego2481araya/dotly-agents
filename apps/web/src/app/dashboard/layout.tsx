"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { LayoutDashboard, Bot, TrendingUp, Users, DollarSign } from "lucide-react"
import { cn } from "@/lib/utils"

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
  { href: "/dashboard/strategy", label: "Estrategia", icon: TrendingUp },
  { href: "/dashboard/sales",    label: "Ventas",     icon: Users },
  { href: "/dashboard/finance",  label: "Finanzas",   icon: DollarSign },
]

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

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
      </header>

      {/* ── Main content ── */}
      <main className="flex-1 overflow-y-auto pb-20">
        {children}
      </main>

      {/* ── Bottom navigation ── */}
      <nav
        className="fixed bottom-0 left-0 right-0 z-50 border-t px-2 py-2"
        style={{
          background: "var(--da-bg-elevated)",
          borderColor: "var(--da-border)",
        }}
      >
        <div className="flex items-center justify-around max-w-md mx-auto">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href

            return (
              <Link
                key={item.href}
                href={item.href}
                className="flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-colors"
                style={{
                  color: isActive ? "var(--da-violet)" : "var(--da-text-4)",
                  background: isActive ? "rgba(124,107,255,.10)" : "transparent",
                  transition: `color var(--da-fast) var(--da-ease-out), background var(--da-fast) var(--da-ease-out)`,
                }}
              >
                <Icon size={20} />
                <span
                  style={{
                    fontSize: "10px",
                    fontFamily: "var(--da-font-mono)",
                    letterSpacing: "0.04em",
                    textTransform: "uppercase",
                    fontWeight: 500,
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
