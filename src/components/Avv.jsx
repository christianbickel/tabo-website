import { useEffect, useRef, useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import { createAvvPdfDataUrl, sanitizePdfFilename } from '../lib/avvPdf'
import './Avv.css'

function todayDisplayValue() {
  return new Date().toLocaleDateString('de-DE', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  })
}

function formatDateTime(date) {
  return date.toLocaleString('de-DE', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  })
}

async function sha256Hex(value) {
  const data = new TextEncoder().encode(value)
  const digest = await crypto.subtle.digest('SHA-256', data)
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('')
}

const initialForm = {
  companyName: '',
  companyStreet: '',
  companyZip: '',
  companyCountry: 'Österreich',
  companyRep: '',
  companyEmail: '',
  signPlace: '',
}

export default function Avv() {
  const canvasRef = useRef(null)
  const drawingRef = useRef(false)
  const hasStrokeRef = useRef(false)

  const [form, setForm] = useState(initialForm)
  const [consent, setConsent] = useState(false)
  const [hasStroke, setHasStroke] = useState(false)
  const [signed, setSigned] = useState(false)
  const [signing, setSigning] = useState(false)
  const [clientSignature, setClientSignature] = useState('')
  const [audit, setAudit] = useState(null)
  const [pendingMail, setPendingMail] = useState(null)
  const [feedback, setFeedback] = useState('')
  const [mailError, setMailError] = useState('')
  const containerRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const resize = () => {
      const ratio = window.devicePixelRatio || 1
      const rect = canvas.getBoundingClientRect()
      const snapshot = canvas.toDataURL()
      canvas.width = Math.max(1, Math.floor(rect.width * ratio))
      canvas.height = Math.max(1, Math.floor(rect.height * ratio))
      const ctx = canvas.getContext('2d')
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      ctx.lineCap = 'round'
      ctx.lineJoin = 'round'
      ctx.strokeStyle = '#1e3a8a'
      ctx.lineWidth = 2
      if (hasStrokeRef.current) {
        const img = new Image()
        img.onload = () => ctx.drawImage(img, 0, 0, rect.width, rect.height)
        img.src = snapshot
      } else {
        ctx.clearRect(0, 0, rect.width, rect.height)
      }
    }

    resize()
    window.addEventListener('resize', resize)
    return () => window.removeEventListener('resize', resize)
  }, [])

  const getPoint = (event) => {
    const canvas = canvasRef.current
    const rect = canvas.getBoundingClientRect()
    const source = event.touches ? event.touches[0] : event
    return {
      x: source.clientX - rect.left,
      y: source.clientY - rect.top,
    }
  }

  const startDraw = (event) => {
    if (signed) return
    event.preventDefault()
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const point = getPoint(event)
    drawingRef.current = true
    ctx.beginPath()
    ctx.moveTo(point.x, point.y)
  }

  const draw = (event) => {
    if (!drawingRef.current || signed) return
    event.preventDefault()
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const point = getPoint(event)
    ctx.lineTo(point.x, point.y)
    ctx.stroke()
    if (!hasStrokeRef.current) {
      hasStrokeRef.current = true
      setHasStroke(true)
    }
  }

  const endDraw = () => {
    drawingRef.current = false
  }

  const clearSignature = () => {
    if (signed) return
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const rect = canvas.getBoundingClientRect()
    ctx.clearRect(0, 0, rect.width, rect.height)
    hasStrokeRef.current = false
    setHasStroke(false)
  }

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const requiredFilled =
    form.companyName.trim() &&
    form.companyStreet.trim() &&
    form.companyZip.trim() &&
    form.companyCountry.trim() &&
    form.companyRep.trim() &&
    form.companyEmail.trim() &&
    form.signPlace.trim() &&
    hasStroke &&
    consent

  useEffect(() => {
    if (!pendingMail || !signed) return

    let cancelled = false

    const sendSignedPdf = async () => {
      setSigning(true)
      setMailError('')

      try {
        // Wait until the signed UI (signature image + audit) is painted.
        await new Promise((resolve) => setTimeout(resolve, 150))
        if (cancelled || !containerRef.current) return

        containerRef.current.classList.add('avv-pdf-export')
        const documentPdfDataUrl = await createAvvPdfDataUrl(containerRef.current)
        containerRef.current.classList.remove('avv-pdf-export')

        if (cancelled) return

        const response = await fetch('/api/avv-sign', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            ...pendingMail,
            documentPdfDataUrl,
            documentPdfFilename: sanitizePdfFilename(pendingMail.companyName),
          }),
        })
        const data = await response.json()
        if (!response.ok) {
          throw new Error(data?.error || 'E-Mail-Versand fehlgeschlagen.')
        }

        setFeedback(
          'Der AVV wurde unterzeichnet. Das vollständige PDF wurde per E-Mail versendet. Sie können das Dokument zusätzlich drucken oder speichern.'
        )
        setPendingMail(null)
      } catch (error) {
        containerRef.current?.classList.remove('avv-pdf-export')
        setMailError(
          error.message ||
            'Unterzeichnung gespeichert, aber der PDF-E-Mail-Versand ist fehlgeschlagen.'
        )
        setPendingMail(null)
      } finally {
        if (!cancelled) setSigning(false)
      }
    }

    sendSignedPdf()
    return () => {
      cancelled = true
    }
  }, [pendingMail, signed])

  const handleSign = async (event) => {
    event.preventDefault()
    if (!requiredFilled || signed || signing) return

    setSigning(true)
    setFeedback('')
    setMailError('')

    try {
      const canvas = canvasRef.current
      const signatureDataUrl = canvas.toDataURL('image/png')
      const signedAt = new Date()
      const payloadBase = {
        ...form,
        signedAt: signedAt.toISOString(),
        signedAtDisplay: formatDateTime(signedAt),
        contractorDate: todayDisplayValue(),
      }
      const signatureId = await sha256Hex(JSON.stringify(payloadBase))

      const auditInfo = {
        ...payloadBase,
        signatureId,
      }

      setClientSignature(signatureDataUrl)
      setAudit(auditInfo)
      setSigned(true)
      setPendingMail(auditInfo)
      setFeedback(
        'Der AVV wurde unterzeichnet. Das PDF wird erzeugt und per E-Mail versendet...'
      )
    } catch (error) {
      setMailError(error.message || 'Unterzeichnung fehlgeschlagen.')
      setSigning(false)
    }
  }

  return (
    <div className={`avv-page min-h-screen ${signed ? 'is-signed' : ''}`}>
      <nav className="avv-nav fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2">
            <img src="/tabo-logo.svg" alt="Tabo GmbH" className="h-8" />
          </a>
          <a
            href="#"
            className="inline-flex items-center gap-2 text-sm font-medium text-charcoal/70 hover:text-charcoal transition-colors"
          >
            <ArrowLeft size={16} />
            Zurück
          </a>
        </div>
      </nav>

      <main className="avv-main max-w-6xl mx-auto px-4 sm:px-6 pt-28 pb-16">
        <div className="avv-container" ref={containerRef}>
          <form id="avvForm" onSubmit={handleSign}>
            <h1>Auftragsverarbeitungsvertrag (AVV)</h1>
            <div className="avv-subtitle">
              gemäß Art. 28 EU-DSGVO und Art. 9 CH-DSG / DSG-FL
            </div>

            <p>
              Zwischen den Parteien wird nachfolgender Vertrag zur
              Auftragsverarbeitung geschlossen:
            </p>

            <div className="avv-party-box">
              <strong>1. Verantwortlicher (Kunde / Auftraggeber):</strong>
              <div className="avv-form-grid">
                <div className="avv-form-group full-width">
                  <label htmlFor="companyName">Firmenname / Vollständiger Name</label>
                  <input
                    type="text"
                    id="companyName"
                    name="companyName"
                    value={form.companyName}
                    onChange={handleChange}
                    placeholder="Musterfirma GmbH"
                    required
                    readOnly={signed}
                  />
                </div>
                <div className="avv-form-group full-width">
                  <label htmlFor="companyStreet">Straße &amp; Hausnummer</label>
                  <input
                    type="text"
                    id="companyStreet"
                    name="companyStreet"
                    value={form.companyStreet}
                    onChange={handleChange}
                    placeholder="Musterstraße 1"
                    required
                    readOnly={signed}
                  />
                </div>
                <div className="avv-form-group">
                  <label htmlFor="companyZip">PLZ &amp; Ort</label>
                  <input
                    type="text"
                    id="companyZip"
                    name="companyZip"
                    value={form.companyZip}
                    onChange={handleChange}
                    placeholder="12345 Musterstadt"
                    required
                    readOnly={signed}
                  />
                </div>
                <div className="avv-form-group">
                  <label htmlFor="companyCountry">Land</label>
                  <input
                    type="text"
                    id="companyCountry"
                    name="companyCountry"
                    value={form.companyCountry}
                    onChange={handleChange}
                    required
                    readOnly={signed}
                  />
                </div>
                <div className="avv-form-group">
                  <label htmlFor="companyRep">Vertreten durch (Geschäftsführung)</label>
                  <input
                    type="text"
                    id="companyRep"
                    name="companyRep"
                    value={form.companyRep}
                    onChange={handleChange}
                    placeholder="Max Mustermann"
                    required
                    readOnly={signed}
                  />
                </div>
                <div className="avv-form-group">
                  <label htmlFor="companyEmail">E-Mail-Adresse (für Rückfragen)</label>
                  <input
                    type="email"
                    id="companyEmail"
                    name="companyEmail"
                    value={form.companyEmail}
                    onChange={handleChange}
                    placeholder="office@musterfirma.at"
                    required
                    readOnly={signed}
                  />
                </div>
              </div>
            </div>

            <div className="avv-party-box">
              <strong>2. Auftragsverarbeiter (Auftragnehmer):</strong>
              <br />
              <br />
              <strong>Tabo GmbH</strong>
              <br />
              Webseite:{' '}
              <a href="https://www.tabo.li" target="_blank" rel="noopener noreferrer">
                www.tabo.li
              </a>
              <br />
              E-Mail: datenschutz@tabo.li
            </div>

            <h2>§ 1 Gegenstand, Dauer und Zweck der Verarbeitung</h2>
            <p>
              <strong>1. Gegenstand:</strong> Der Auftragnehmer erbringt für den
              Auftraggeber Software-as-a-Service (SaaS)-Dienstleistungen und digitale
              Webdienste gemäß den Bestimmungen des Hauptvertrages. Im Rahmen dieser
              Leistungen verarbeitet der Auftragnehmer personenbezogene Daten für den
              Auftraggeber.
            </p>
            <p>
              <strong>2. Dauer:</strong> Die Laufzeit dieses AVV richtet sich nach der
              Laufzeit des Hauptvertrages.
            </p>
            <p>
              <strong>3. Art und Zweck:</strong> Bereitstellung, Betrieb,
              Datenbankverwaltung, Hosting und Wartung der Softwareplattformen der Tabo
              GmbH.
            </p>

            <h2>§ 2 Kategorien betroffener Personen und Daten</h2>
            <p>
              <strong>1. Betroffene Personen:</strong> Kunden, Nutzer, Endanwender sowie
              Mitarbeiter und Ansprechpartner des Auftraggebers.
            </p>
            <p>
              <strong>2. Datenkategorien:</strong> Stammdaten (Name, Adresse),
              Kontaktdaten (E-Mail, Telefon), Nutzungs- und Metadaten (IP-Adresse,
              Zeitstempel) sowie vom Kunden eingegebene Inhaltsdaten.
            </p>

            <h2>§ 3 Pflichten und Weisungsgebundenheit</h2>
            <p>
              1. Der Auftragnehmer verarbeitet personenbezogene Daten ausschließlich auf
              dokumentierte Weisung des Auftraggebers.
            </p>
            <p>
              2. Alle mit der Verarbeitung betrauten Personen sind zur Vertraulichkeit
              verpflichtet.
            </p>
            <p>
              3.{' '}
              <strong>
                Sämtliche Kundendaten werden ausschließlich auf Servern innerhalb der
                Europäischen Union (EU) / des Europäischen Wirtschaftsraums (EWR)
                gehostet.
              </strong>
            </p>

            <h2>§ 4 Einsatz von Sub-Auftragnehmern</h2>
            <p>
              1. Der Auftraggeber genehmigt hiermit den Einsatz der folgenden
              Infrastruktur-Partner:
            </p>
            <table>
              <thead>
                <tr>
                  <th>Sub-Auftragnehmer</th>
                  <th>Funktion / Leistung</th>
                  <th>Datenstandort / Region</th>
                  <th>Rechtsgrundlage / Garantien</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <strong>Vercel Inc.</strong>
                  </td>
                  <td>Webhosting, Edge Network &amp; Deployment</td>
                  <td>EU-Region (z. B. Frankfurt)</td>
                  <td>EU Standardvertragsklauseln (SCC) / DPA</td>
                </tr>
                <tr>
                  <td>
                    <strong>Supabase Inc.</strong>
                  </td>
                  <td>Datenbank, Authentifizierung &amp; Data Storage</td>
                  <td>EU-Region (z. B. Frankfurt)</td>
                  <td>EU Standardvertragsklauseln (SCC) / DPA</td>
                </tr>
              </tbody>
            </table>
            <p>
              2. Der Auftragnehmer schließt mit allen Unterauftragsverarbeitern Verträge
              nach Art. 28 Abs. 4 DSGVO ab.
            </p>

            <h2>§ 5 Technische und Organisatorische Maßnahmen (TOM)</h2>
            <p>Der Auftragnehmer garantiert Datensicherheit insbesondere durch:</p>
            <ul>
              <li>
                Verschlüsselung aller Daten im Ruhezustand (AES-256) und bei Übertragung
                (TLS/HTTPS).
              </li>
              <li>Strikte Zugriffskontrolle nach dem Least-Privilege-Prinzip.</li>
              <li>
                Automatisierte Backups und logische Mandantentrennung auf den
                EU-Cloud-Systemen.
              </li>
            </ul>

            <h2>§ 6 Rechte der Betroffenen und Löschung</h2>
            <p>
              1. Der Auftragnehmer unterstützt den Auftraggeber bei Betroffenenanfragen
              (Auskunft, Löschung etc.) und informiert bei Datenschutzverletzungen
              unverzüglich.
            </p>
            <p>
              2. Nach Vertragsende werden alle Daten nach Wahl des Auftraggebers gelöscht
              oder zurückgegeben.
            </p>

            <div className="avv-signature-section">
              <div className="avv-signature-box">
                <div className="avv-form-group">
                  <label htmlFor="signPlace">Ort</label>
                  <input
                    type="text"
                    id="signPlace"
                    name="signPlace"
                    value={form.signPlace}
                    onChange={handleChange}
                    placeholder="Ort der Unterzeichnung"
                    required
                    readOnly={signed}
                  />
                </div>
                <p className="avv-sign-date-line">Datum: {todayDisplayValue()}</p>

                {!signed ? (
                  <div className="avv-sign-pad-wrap">
                    <label>Unterschrift Auftraggeber</label>
                    <canvas
                      ref={canvasRef}
                      className="avv-sign-pad"
                      onMouseDown={startDraw}
                      onMouseMove={draw}
                      onMouseUp={endDraw}
                      onMouseLeave={endDraw}
                      onTouchStart={startDraw}
                      onTouchMove={draw}
                      onTouchEnd={endDraw}
                    />
                    <div className="avv-sign-pad-actions">
                      <button type="button" className="secondary" onClick={clearSignature}>
                        Unterschrift löschen
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="avv-client-signature-wrap">
                    <img
                      src={clientSignature}
                      alt="Unterschrift Auftraggeber"
                      className="avv-client-signature"
                    />
                  </div>
                )}
                <p>
                  <strong>Unterschrift Auftraggeber (Kunde)</strong>
                  {form.companyRep ? ` – ${form.companyRep}` : ''}
                </p>
              </div>

              <div className="avv-signature-box">
                <p>Ruggell, den {todayDisplayValue()}</p>
                <br />
                <div
                  className="avv-signature-image"
                  role="img"
                  aria-label="Unterschrift Tabo GmbH"
                  onContextMenu={(event) => event.preventDefault()}
                  onDragStart={(event) => event.preventDefault()}
                />
                <p>
                  <strong>Tabo GmbH (Auftragnehmer)</strong>
                </p>
              </div>
            </div>

            {!signed && (
              <div className="avv-consent-box">
                <label className="avv-consent-label">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(event) => setConsent(event.target.checked)}
                  />
                  <span>
                    Ich bestätige, dass ich diesen Auftragsverarbeitungsvertrag gelesen
                    habe und als Vertreter des Auftraggebers verbindlich mit einer
                    einfachen elektronischen Signatur unterzeichne.
                  </span>
                </label>
                <p className="avv-ees-note">
                  Hinweis: Es handelt sich um eine einfache elektronische Signatur (EES),
                  keine qualifizierte elektronische Signatur (QES).
                </p>
              </div>
            )}

            {signed && audit && (
              <div className="avv-audit-box">
                <strong>Signaturnachweis (einfache elektronische Signatur)</strong>
                <p>Unterzeichner: {audit.companyRep}</p>
                <p>E-Mail: {audit.companyEmail}</p>
                <p>Ort: {audit.signPlace}</p>
                <p>Zeitpunkt: {audit.signedAtDisplay}</p>
                <p className="avv-audit-id">Signatur-ID: {audit.signatureId}</p>
              </div>
            )}

            {feedback && <p className="avv-feedback success">{feedback}</p>}
            {mailError && <p className="avv-feedback error">{mailError}</p>}

            <div className="avv-btn-container">
              {!signed && (
                <button type="submit" disabled={!requiredFilled || signing}>
                  {signing ? 'Wird unterzeichnet...' : 'Vertrag verbindlich unterzeichnen'}
                </button>
              )}
              <button
                type="button"
                className="secondary"
                onClick={() => window.print()}
              >
                Vertrag drucken / als PDF speichern
              </button>
            </div>
          </form>
        </div>
      </main>

      <footer className="avv-footer border-t border-gray-100 py-8 bg-white">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-charcoal/40">
          <p>
            &copy; {new Date().getFullYear()} Tabo GmbH. Alle Rechte vorbehalten.
          </p>
          <div className="flex items-center gap-4">
            <a href="#blog" className="hover:text-charcoal transition-colors">
              Blog
            </a>
            <a href="#avv" className="hover:text-charcoal transition-colors">
              AVV
            </a>
            <a href="#datenschutz" className="hover:text-charcoal transition-colors">
              Datenschutz
            </a>
            <a href="#impressum" className="hover:text-charcoal transition-colors">
              Impressum
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
