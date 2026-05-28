import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Bot, Zap, Globe, Heart, Shield, Users } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Sobre nosotros — dotly agents",
  description: "La historia detrás del primer co-fundador IA para emprendedores de LATAM.",
}

const values = [
  {
    icon: Globe,
    title: "Hecho para LATAM",
    desc: "Diseñado específicamente para el emprendedor latinoamericano — en español, con contexto local, integrado con los sistemas que ya usan.",
  },
  {
    icon: Zap,
    title: "Acción, no solo insights",
    desc: "La mayoría de herramientas te dicen qué hacer. dotly agents lo hace por ti. Cada agente ejecuta, no solo recomienda.",
  },
  {
    icon: Shield,
    title: "Tus datos, tu negocio",
    desc: "Los agentes leen tus datos de dot-ly para trabajar, pero nunca los almacenamos ni compartimos. Tu información permanece en tu cuenta.",
  },
  {
    icon: Heart,
    title: "Construido por emprendedores",
    desc: "Somos el equipo de dot-ly. Conocemos de cerca el caos de correr un negocio solo — por eso construimos la herramienta que nosotros mismos necesitábamos.",
  },
]

const milestones = [
  { year: "2024", text: "dot-ly.com lanza como ERP para negocios en Costa Rica" },
  { year: "2025", text: "Más de 500 negocios en LATAM usando dot-ly en su operación diaria" },
  { year: "2025", text: "Nace dotly agents: la capa de IA sobre dot-ly para emprendedores solos" },
  { year: "2026", text: "25+ agentes activos, 6 categorías, expansión a toda LATAM" },
]

export default function AboutPage() {
  return (
    <div className="text-white">

      {/* ── HERO ── */}
      <section className="px-4 pt-16 pb-20 text-center relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-indigo-600/8 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-2xl mx-auto space-y-5">
          <p className="text-slate-400 text-sm uppercase tracking-widest font-medium">Sobre nosotros</p>
          <h1 className="text-3xl md:text-4xl font-bold leading-tight">
            El primer co-fundador IA{" "}
            <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
              construido para LATAM
            </span>
          </h1>
          <p className="text-slate-400 text-base leading-relaxed max-w-lg mx-auto">
            dotly agents nació de una pregunta simple: ¿por qué el emprendedor latinoamericano
            tiene que hacer todo solo cuando la IA puede hacer la mitad?
          </p>
        </div>
      </section>

      {/* ── ORIGEN ── */}
      <section className="px-4 py-16 border-y border-white/5">
        <div className="max-w-2xl mx-auto space-y-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-bold text-sm shrink-0">
              da
            </div>
            <div>
              <p className="font-semibold text-white text-sm">dotly agents</p>
              <p className="text-xs text-slate-500">Producto de dot-ly.com · Costa Rica</p>
            </div>
          </div>

          <p className="text-slate-300 leading-relaxed">
            Somos el equipo de <a href="https://dot-ly.com" target="_blank" rel="noopener noreferrer" className="text-indigo-400 hover:text-indigo-300 transition-colors">dot-ly.com</a>,
            el sistema de gestión para negocios en Costa Rica y LATAM. Llevamos años viendo de cerca
            cómo los emprendedores manejan su negocio solo — y el costo real que eso tiene.
          </p>

          <p className="text-slate-400 leading-relaxed">
            El{" "}
            <span className="text-white font-medium">61% de los solopreneurs</span>{" "}
            subestima lo difícil que es manejar todos los roles del negocio al mismo tiempo. Se pierden{" "}
            <span className="text-white font-medium">16 horas por semana</span>{" "}
            en tareas administrativas que no generan ingresos. El{" "}
            <span className="text-white font-medium">72% cita ingresos inconsistentes</span>{" "}
            como razón para considerar abandonar.
          </p>

          <p className="text-slate-400 leading-relaxed">
            Con dot-ly, ya teníamos los datos del negocio: facturas, clientes, inventario, leads, citas.
            La pregunta era obvia — ¿por qué no hacer que esos datos trabajen para el emprendedor, en vez
            de que el emprendedor trabaje para organizarlos?
          </p>

          <p className="text-slate-300 leading-relaxed">
            dotly agents es la respuesta. Una capa de inteligencia artificial que convierte los datos
            de tu negocio en decisiones y acciones automáticas — sin que tengas que pedírselo.
          </p>
        </div>
      </section>

      {/* ── VALORES ── */}
      <section className="px-4 py-20">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-slate-400 text-sm uppercase tracking-widest font-medium mb-3">Lo que nos guía</p>
            <h2 className="text-2xl md:text-3xl font-bold">Principios, no promesas</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {values.map((v) => {
              const Icon = v.icon
              return (
                <div key={v.title} className="bg-slate-900/60 border border-white/5 rounded-2xl p-6 hover:border-indigo-500/20 transition-colors">
                  <div className="w-9 h-9 rounded-lg bg-indigo-600/10 border border-indigo-500/20 flex items-center justify-center mb-4">
                    <Icon size={16} className="text-indigo-400" />
                  </div>
                  <h3 className="font-semibold text-white mb-2">{v.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{v.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── TIMELINE ── */}
      <section className="px-4 py-20 bg-slate-900/30 border-y border-white/5">
        <div className="max-w-xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-slate-400 text-sm uppercase tracking-widest font-medium mb-3">Historia</p>
            <h2 className="text-2xl md:text-3xl font-bold">De dot-ly a dotly agents</h2>
          </div>
          <div className="relative">
            <div className="absolute left-[42px] top-0 bottom-0 w-px bg-white/5" />
            <div className="space-y-8">
              {milestones.map((m, i) => (
                <div key={i} className="flex gap-5 items-start">
                  <div className="relative z-10 w-[84px] shrink-0 flex flex-col items-center">
                    <div className="w-2.5 h-2.5 rounded-full bg-indigo-500 mt-1.5" />
                  </div>
                  <div className="pb-2">
                    <span className="text-xs font-mono text-indigo-500 font-semibold">{m.year}</span>
                    <p className="text-sm text-slate-300 mt-0.5 leading-relaxed">{m.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── DOT-LY CONNECTION ── */}
      <section className="px-4 py-20">
        <div className="max-w-2xl mx-auto">
          <div className="bg-slate-900/60 border border-white/5 rounded-2xl p-8 text-center space-y-5">
            <div className="flex items-center justify-center gap-4">
              <div className="bg-slate-800 border border-white/10 rounded-xl px-4 py-2 text-sm font-semibold text-white">
                dot-ly
              </div>
              <div className="flex items-center gap-1.5 text-indigo-400">
                <Zap size={14} />
                <span className="text-xs font-medium">powered by</span>
              </div>
              <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold text-[11px]">
                da
              </div>
            </div>
            <h2 className="text-xl font-bold">dotly agents requiere dot-ly</h2>
            <p className="text-slate-400 text-sm leading-relaxed max-w-md mx-auto">
              Para que los agentes funcionen, necesitan datos reales. Por eso dotly agents está
              construido exclusivamente sobre dot-ly — la fuente de verdad de tu negocio.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
              <a href="https://dot-ly.com/saas" target="_blank" rel="noopener noreferrer">
                <Button variant="ghost" className="text-slate-400 hover:text-white border border-white/10 hover:border-white/20 rounded-xl w-full sm:w-auto">
                  Crear cuenta en dot-ly
                  <ArrowRight size={14} className="ml-2" />
                </Button>
              </a>
              <Link href="/register">
                <Button className="bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl w-full sm:w-auto">
                  Ya tengo dot-ly → Conectar
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── EQUIPO ── */}
      <section className="px-4 py-20 border-t border-white/5">
        <div className="max-w-xl mx-auto text-center space-y-5">
          <div className="w-12 h-12 rounded-2xl bg-indigo-600/10 border border-indigo-500/20 flex items-center justify-center mx-auto">
            <Users size={20} className="text-indigo-400" />
          </div>
          <h2 className="text-2xl font-bold">El equipo</h2>
          <p className="text-slate-400 text-sm leading-relaxed">
            Somos un equipo pequeño y enfocado, basado en Costa Rica, con la misión de democratizar
            el acceso a herramientas de IA para el emprendedor latinoamericano. Creemos que la
            tecnología debería trabajar para ti — no al revés.
          </p>
          <div className="flex items-center justify-center gap-2 pt-2">
            <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
            <p className="text-xs text-slate-500">Costa Rica · dot-ly.com</p>
          </div>
        </div>
      </section>

    </div>
  )
}
