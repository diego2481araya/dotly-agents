const { default: makeWASocket, useMultiFileAuthState, DisconnectReason } = require('@whiskeysockets/baileys')
const Anthropic = require('@anthropic-ai/sdk').default
require('dotenv').config({ path: '../../agents/.env' })

const claude = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

// Historial de conversación por número (en memoria — reemplazar con Supabase en producción)
const conversaciones = new Map()

const SYSTEM_PROMPT = `Eres el co-piloto IA de un emprendedor latinoamericano. Tu nombre es dotly agents.

Cuando el emprendedor te escribe por WhatsApp:
- Respondes de forma concisa y directa (máximo 3 párrafos, es WhatsApp)
- Ayudas con: estrategia de negocio, contenido, ventas, análisis de clientes, decisiones
- Si piden un resumen del negocio, das un briefing estructurado
- Si reportan una reunión, extraes los puntos clave y to-dos
- Si piden ideas de contenido, das 3 opciones concretas con ángulos distintos
- Siempre en español, tono de socio/co-fundador: directo, empático, accionable
- Cuando no tienes datos reales del negocio, lo dices y preguntas para personalizar`

async function responderConClaude(numero, mensaje) {
  if (!conversaciones.has(numero)) {
    conversaciones.set(numero, [])
  }

  const historial = conversaciones.get(numero)
  historial.push({ role: 'user', content: mensaje })

  // Mantener solo los últimos 10 turnos para no sobrepasar tokens
  if (historial.length > 20) historial.splice(0, 2)

  const response = await claude.messages.create({
    model: 'claude-haiku-4-5-20251001',
    max_tokens: 512,
    system: SYSTEM_PROMPT,
    messages: historial,
  })

  const respuesta = response.content[0].text
  historial.push({ role: 'assistant', content: respuesta })

  return respuesta
}

async function conectar() {
  const { state, saveCreds } = await useMultiFileAuthState('auth')

  const sock = makeWASocket({
    auth: state,
    printQRInTerminal: true,
    getMessage: async () => ({ conversation: '' }),
  })

  sock.ev.on('creds.update', saveCreds)

  sock.ev.on('messages.upsert', async ({ messages, type }) => {
    if (type !== 'notify') return

    const msg = messages[0]
    if (!msg.message || msg.key.fromMe) return

    const texto =
      msg.message.conversation ||
      msg.message.extendedTextMessage?.text ||
      msg.message.imageMessage?.caption ||
      ''

    if (!texto.trim()) return

    const remitente = msg.key.remoteJid
    console.log(`[WhatsApp → Socio] ${remitente}: ${texto}`)

    try {
      // Indicador de "escribiendo..."
      await sock.sendPresenceUpdate('composing', remitente)

      const respuesta = await responderConClaude(remitente, texto)

      await sock.sendMessage(remitente, { text: respuesta })
      await sock.sendPresenceUpdate('paused', remitente)

      console.log(`[Socio → WhatsApp] ${remitente}: ${respuesta.slice(0, 80)}...`)
    } catch (err) {
      console.error('[Error]', err.message)
      await sock.sendMessage(remitente, {
        text: 'Hubo un error procesando tu mensaje. Intenta de nuevo en un momento.',
      })
    }
  })

  sock.ev.on('connection.update', ({ connection, lastDisconnect, qr }) => {
    if (qr) console.log('\n[Socio] Escanea el QR con tu WhatsApp ↑\n')
    if (connection === 'close') {
      const reconectar = lastDisconnect?.error?.output?.statusCode !== DisconnectReason.loggedOut
      if (reconectar) {
        console.log('[Socio] Reconectando...')
        conectar()
      } else {
        console.log('[Socio] Sesión cerrada. Elimina /auth y vuelve a escanear QR.')
      }
    }
    if (connection === 'open') console.log('[Socio] ✓ WhatsApp conectado y listo')
  })
}

conectar()
