import { readFileSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import {
  dataUrlToLettermintAttachment,
  getLettermintConfig,
  sendLettermintEmail,
} from './api/lib/lettermint.js'

function parseEnvFile(filePath) {
  if (!existsSync(filePath)) return {}

  const parsed = {}
  const content = readFileSync(filePath, 'utf8')
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim()
    if (!line || line.startsWith('#')) continue
    const separatorIndex = line.indexOf('=')
    if (separatorIndex <= 0) continue
    const key = line.slice(0, separatorIndex).trim()
    let value = line.slice(separatorIndex + 1).trim()
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1)
    }
    parsed[key] = value
  }
  return parsed
}

function contactApiPlugin(mode) {
  const env = {
    ...loadEnv(mode, process.cwd(), ''),
    ...parseEnvFile(resolve(process.cwd(), 'env.local')),
    ...parseEnvFile(resolve(process.cwd(), '.env.local')),
  }
  const { apiToken, from } = getLettermintConfig({
    ...process.env,
    ...env,
  })

  const readJsonBody = (req) =>
    new Promise((resolve, reject) => {
      let body = ''
      req.on('data', (chunk) => {
        body += chunk
      })
      req.on('end', () => {
        try {
          resolve(body ? JSON.parse(body) : {})
        } catch (error) {
          reject(error)
        }
      })
      req.on('error', reject)
    })

  const sendJson = (res, statusCode, payload) => {
    res.statusCode = statusCode
    res.setHeader('Content-Type', 'application/json')
    res.end(JSON.stringify(payload))
  }

  const buildAvvMailBody = (payload) =>
    [
      'Ein AVV wurde mit einer einfachen elektronischen Signatur unterzeichnet.',
      '',
      `Firma: ${payload.companyName}`,
      `Adresse: ${payload.companyStreet}, ${payload.companyZip}, ${payload.companyCountry}`,
      `Vertreten durch: ${payload.companyRep}`,
      `E-Mail Auftraggeber: ${payload.companyEmail}`,
      `Ort der Unterzeichnung: ${payload.signPlace}`,
      `Zeitpunkt: ${payload.signedAtDisplay}`,
      `Signatur-ID: ${payload.signatureId}`,
      '',
      'Auftragnehmer: Tabo GmbH',
      'Hinweis: Einfache elektronische Signatur (EES), keine QES.',
      '',
      'Im Anhang finden Sie das vollstaendige unterzeichnete AVV als PDF.',
    ].join('\n')

  return {
    name: 'contact-api',
    configureServer(server) {
      server.middlewares.use('/api/contact', async (req, res) => {
        if (req.method !== 'POST') {
          sendJson(res, 405, { error: 'Method not allowed.' })
          return
        }

        if (!apiToken || !from) {
          sendJson(res, 500, {
            error: 'LETTERMINT_API oder LETTERMINT_FROM ist nicht gesetzt.',
          })
          return
        }

        try {
          const { name, email, message } = await readJsonBody(req)

          if (!name || !email || !message) {
            sendJson(res, 400, { error: 'Bitte alle Felder ausfuellen.' })
            return
          }

          await sendLettermintEmail({
            apiToken,
            from,
            to: 'christian@tabo.li',
            replyTo: email,
            subject: `Neue Website-Anfrage von ${name}`,
            text: `Name: ${name}\nE-Mail: ${email}\n\nNachricht:\n${message}`,
          })

          sendJson(res, 200, { ok: true })
        } catch {
          sendJson(res, 500, { error: 'E-Mail Versand fehlgeschlagen.' })
        }
      })

      server.middlewares.use('/api/avv-sign', async (req, res) => {
        if (req.method !== 'POST') {
          sendJson(res, 405, { error: 'Method not allowed.' })
          return
        }

        if (!apiToken || !from) {
          sendJson(res, 500, {
            error: 'LETTERMINT_API oder LETTERMINT_FROM ist nicht gesetzt.',
          })
          return
        }

        try {
          const payload = await readJsonBody(req)
          const {
            companyName,
            companyStreet,
            companyZip,
            companyCountry,
            companyRep,
            companyEmail,
            signPlace,
            signedAtDisplay,
            signatureId,
            documentPdfDataUrl,
            documentPdfFilename,
          } = payload

          if (
            !companyName ||
            !companyStreet ||
            !companyZip ||
            !companyCountry ||
            !companyRep ||
            !companyEmail ||
            !signPlace ||
            !signedAtDisplay ||
            !signatureId ||
            !documentPdfDataUrl
          ) {
            sendJson(res, 400, { error: 'Unvollstaendige Signaturdaten.' })
            return
          }

          const attachment = dataUrlToLettermintAttachment(
            documentPdfDataUrl,
            documentPdfFilename || 'AVV_unterzeichnet.pdf'
          )

          if (!attachment) {
            sendJson(res, 400, { error: 'PDF-Anhang ist ungueltig.' })
            return
          }

          await sendLettermintEmail({
            apiToken,
            from,
            to: ['christian@tabo.li', companyEmail],
            replyTo: companyEmail,
            subject: `AVV unterzeichnet: ${companyName}`,
            text: buildAvvMailBody(payload),
            attachments: [attachment],
          })

          sendJson(res, 200, { ok: true })
        } catch {
          sendJson(res, 500, { error: 'E-Mail Versand fehlgeschlagen.' })
        }
      })
    },
  }
}

export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss(), contactApiPlugin(mode)],
}))
