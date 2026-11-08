import { getLettermintConfig, sendLettermintEmail } from './lib/lettermint.js'

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed.' })
  }

  const { apiToken, from } = getLettermintConfig()
  if (!apiToken || !from) {
    return res.status(500).json({ error: 'LETTERMINT_API oder LETTERMINT_FROM ist nicht gesetzt.' })
  }

  const { name, email, message } = req.body || {}

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Bitte alle Felder ausfuellen.' })
  }

  try {
    await sendLettermintEmail({
      apiToken,
      from,
      to: 'christian@tabo.li',
      replyTo: email,
      subject: `Neue Website-Anfrage von ${name}`,
      text: `Name: ${name}\nE-Mail: ${email}\n\nNachricht:\n${message}`,
    })

    return res.status(200).json({ ok: true })
  } catch {
    return res.status(500).json({ error: 'E-Mail Versand fehlgeschlagen.' })
  }
}
