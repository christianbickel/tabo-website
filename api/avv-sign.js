import {
  dataUrlToLettermintAttachment,
  getLettermintConfig,
  sendLettermintEmail,
} from './lib/lettermint.js'

function buildMailBody(payload) {
  return [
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
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed.' })
  }

  const { apiToken, from } = getLettermintConfig()
  if (!apiToken || !from) {
    return res.status(500).json({ error: 'LETTERMINT_API oder LETTERMINT_FROM ist nicht gesetzt.' })
  }

  const payload = req.body || {}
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
    return res.status(400).json({ error: 'Unvollstaendige Signaturdaten.' })
  }

  try {
    const attachment = dataUrlToLettermintAttachment(
      documentPdfDataUrl,
      documentPdfFilename || 'AVV_unterzeichnet.pdf'
    )

    if (!attachment) {
      return res.status(400).json({ error: 'PDF-Anhang ist ungueltig.' })
    }

    await sendLettermintEmail({
      apiToken,
      from,
      to: ['christian@tabo.li', companyEmail],
      replyTo: companyEmail,
      subject: `AVV unterzeichnet: ${companyName}`,
      text: buildMailBody(payload),
      attachments: [attachment],
    })

    return res.status(200).json({ ok: true })
  } catch {
    return res.status(500).json({ error: 'E-Mail Versand fehlgeschlagen.' })
  }
}
