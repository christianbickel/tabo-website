const LETTERMINT_SEND_URL = 'https://api.lettermint.co/v1/send'

export function getLettermintConfig(env = process.env) {
  const apiToken = env.LETTERMINT_API || env.LETTERMINT_API_KEY
  const from = env.LETTERMINT_FROM
  return { apiToken, from }
}

export async function sendLettermintEmail({
  apiToken,
  from,
  to,
  subject,
  text,
  replyTo,
  attachments = [],
}) {
  if (!apiToken || !from) {
    throw new Error('LETTERMINT_API oder LETTERMINT_FROM ist nicht gesetzt.')
  }

  const recipients = Array.isArray(to) ? to : [to]
  const payload = {
    from,
    to: recipients,
    subject,
    text,
  }

  if (replyTo) {
    payload.reply_to = Array.isArray(replyTo) ? replyTo : [replyTo]
  }

  if (attachments.length > 0) {
    payload.attachments = attachments
  }

  const response = await fetch(LETTERMINT_SEND_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-lettermint-token': apiToken,
    },
    body: JSON.stringify(payload),
  })

  const data = await response.json().catch(() => ({}))

  if (!response.ok) {
    const message = data?.message || data?.error || `Lettermint Fehler (${response.status})`
    throw new Error(message)
  }

  return data
}

export function dataUrlToLettermintAttachment(dataUrl, filename) {
  if (!dataUrl || typeof dataUrl !== 'string') return null
  const match = dataUrl.match(/^data:([^;,]+)(?:;[^,]*)*;base64,(.+)$/)
  if (!match) return null

  return {
    filename,
    content: match[2],
    content_type: match[1],
  }
}
