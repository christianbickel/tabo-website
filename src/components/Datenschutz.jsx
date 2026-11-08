import { ArrowLeft } from 'lucide-react'

function LegalFooter() {
  return (
    <footer className="border-t border-gray-100 py-8">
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
  )
}

export default function Datenschutz() {
  return (
    <div className="min-h-screen bg-white text-charcoal">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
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

      <main className="max-w-3xl mx-auto px-6 pt-32 pb-24">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
          Datenschutzerklärung
        </h1>
        <p className="text-charcoal/50 mb-16">
          Stand: {new Date().toLocaleDateString('de-DE', { month: 'long', year: 'numeric' })}
        </p>

        <div className="space-y-12 text-charcoal/80 leading-relaxed">
          <section>
            <h2 className="text-lg font-semibold text-charcoal mb-3">
              1. Verantwortlicher
            </h2>
            <p>
              Verantwortlicher im Sinne der Datenschutz-Grundverordnung (DSGVO)
              und des liechtensteinischen Datenschutzgesetzes (DSG) ist:
            </p>
            <p className="mt-3">
              Tabo GmbH
              <br />
              Industriestrasse 56
              <br />
              9491 Ruggell
              <br />
              Fürstentum Liechtenstein
            </p>
            <p className="mt-3">
              Telefon:{' '}
              <a
                href="tel:+436605280444"
                className="text-accent hover:text-accent-hover transition-colors"
              >
                +43 660 5280444
              </a>
              <br />
              E-Mail:{' '}
              <a
                href="mailto:hey@tabo.li"
                className="text-accent hover:text-accent-hover transition-colors"
              >
                hey@tabo.li
              </a>
              <br />
              Datenschutz-Anfragen:{' '}
              <a
                href="mailto:datenschutz@tabo.li"
                className="text-accent hover:text-accent-hover transition-colors"
              >
                datenschutz@tabo.li
              </a>
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-charcoal mb-3">
              2. Allgemeines zur Datenverarbeitung
            </h2>
            <p>
              Der Schutz Ihrer personenbezogenen Daten ist uns wichtig. Wir
              verarbeiten personenbezogene Daten ausschließlich im Einklang mit
              der DSGVO, dem DSG sowie den übrigen anwendbaren
              datenschutzrechtlichen Bestimmungen. Personenbezogene Daten sind
              alle Informationen, die sich auf eine identifizierte oder
              identifizierbare natürliche Person beziehen.
            </p>
            <p className="mt-3">
              Die Nutzung unserer Website ist grundsätzlich ohne Angabe
              personenbezogener Daten möglich. Soweit über unsere Website
              personenbezogene Daten erhoben werden (z. B. über das
              Kontaktformular oder den Auftragsverarbeitungsvertrag), erfolgt
              dies nur, soweit es für die jeweilige Zweckbestimmung erforderlich
              ist und auf einer gesetzlichen Grundlage beruht.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-charcoal mb-3">
              3. Hosting und Server-Logfiles
            </h2>
            <p>
              Unsere Website wird bei einem Hosting-Dienstleister betrieben
              (derzeit Vercel Inc.). Beim Aufruf der Website werden
              automatisch Informationen in sogenannten Server-Logfiles
              erfasst, die Ihr Browser übermittelt. Dazu können insbesondere
              gehören:
            </p>
            <ul className="list-disc pl-5 mt-3 space-y-1">
              <li>IP-Adresse</li>
              <li>Datum und Uhrzeit der Anfrage</li>
              <li>aufgerufene URL / Seite</li>
              <li>Browsertyp und -version</li>
              <li>verwendetes Betriebssystem</li>
              <li>Referrer-URL</li>
            </ul>
            <p className="mt-3">
              Die Verarbeitung erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f
              DSGVO (berechtigtes Interesse an der technischen Bereitstellung
              und Sicherheit der Website). Eine Zusammenführung dieser Daten
              mit anderen Datenquellen findet durch uns nicht statt. Die Daten
              werden gelöscht, sobald sie für die genannten Zwecke nicht mehr
              erforderlich sind, soweit keine gesetzlichen
              Aufbewahrungspflichten entgegenstehen.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-charcoal mb-3">
              4. Kontaktformular und E-Mail-Kontakt
            </h2>
            <p>
              Wenn Sie uns über das Kontaktformular oder per E-Mail
              kontaktieren, verarbeiten wir die von Ihnen mitgeteilten Daten
              (insbesondere Name, E-Mail-Adresse und Nachrichteninhalt), um
              Ihre Anfrage zu bearbeiten und mit Ihnen zu kommunizieren.
            </p>
            <p className="mt-3">
              Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO (vorvertragliche
              bzw. vertragliche Kommunikation) bzw. Art. 6 Abs. 1 lit. f DSGVO
              (berechtigtes Interesse an der Beantwortung von Anfragen). Die
              Daten werden gelöscht, sobald die Konversation beendet ist und
              keine gesetzlichen Aufbewahrungspflichten bestehen.
            </p>
            <p className="mt-3">
              Für den Versand von E-Mails nutzen wir den Dienst Lettermint. Die
              Übermittlung erfolgt nur, soweit dies für die Bearbeitung Ihrer
              Anfrage erforderlich ist.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-charcoal mb-3">
              5. Auftragsverarbeitungsvertrag (AVV) und elektronische Signatur
            </h2>
            <p>
              Über unsere Website können Sie einen
              Auftragsverarbeitungsvertrag (AVV) ausfüllen und mit einer
              einfachen elektronischen Signatur unterzeichnen. Dabei
              verarbeiten wir insbesondere:
            </p>
            <ul className="list-disc pl-5 mt-3 space-y-1">
              <li>Firmen- und Kontaktdaten des Auftraggebers</li>
              <li>Name der zeichnungsberechtigten Person</li>
              <li>Ort und Zeitpunkt der Unterzeichnung</li>
              <li>Bild der elektronischen Unterschrift</li>
              <li>technische Prüfsumme / Signatur-ID</li>
              <li>das erzeugte Vertrags-PDF</li>
            </ul>
            <p className="mt-3">
              Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO (Vertrag /
              vorvertragliche Maßnahmen) sowie Art. 6 Abs. 1 lit. c DSGVO in
              Verbindung mit Art. 28 DSGVO (Nachweis der Auftragsverarbeitung).
              Das unterzeichnete Dokument kann an Sie sowie an uns per E-Mail
              übermittelt werden. Die Speicherung erfolgt so lange, wie dies
              für den Vertragsnachweis und gesetzliche Aufbewahrungspflichten
              erforderlich ist.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-charcoal mb-3">
              6. Webanalyse (Vercel Analytics)
            </h2>
            <p>
              Wir nutzen Vercel Analytics zur anonymisierten bzw. pseudonymisierten
              Auswertung der Nutzung unserer Website, um die Stabilität und
              Benutzerfreundlichkeit zu verbessern. Dabei können technische
              Nutzungsdaten verarbeitet werden.
            </p>
            <p className="mt-3">
              Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (berechtigtes
              Interesse an der Analyse und Optimierung unseres Online-Angebots).
              Soweit dabei eine Übermittlung in Drittländer erfolgen kann,
              geschieht dies nur unter Beachtung der gesetzlichen Vorgaben
              (insbesondere geeigneter Garantien nach Art. 46 DSGVO).
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-charcoal mb-3">
              7. Einsatz von Auftragsverarbeitern
            </h2>
            <p>
              Zur Bereitstellung unserer Website und Dienste setzen wir
              Dienstleister ein, die personenbezogene Daten in unserem Auftrag
              verarbeiten können, insbesondere:
            </p>
            <ul className="list-disc pl-5 mt-3 space-y-1">
              <li>Vercel Inc. – Hosting / Bereitstellung der Website</li>
              <li>Lettermint – Versand von Transaktions-E-Mails</li>
            </ul>
            <p className="mt-3">
              Mit Auftragsverarbeitern schließen wir, soweit erforderlich,
              Vereinbarungen gemäß Art. 28 DSGVO. Eine Übermittlung in Drittländer
              erfolgt nur, wenn dafür eine gesetzliche Grundlage besteht
              (z. B. Angemessenheitsbeschluss oder Standardvertragsklauseln).
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-charcoal mb-3">
              8. Cookies und lokale Speicherung
            </h2>
            <p>
              Unsere Website kommt grundsätzlich ohne Tracking-Cookies aus.
              Technisch notwendige Speichervorgänge im Browser (z. B. für den
              Betrieb der Seite) können erfolgen. Sofern wir künftig nicht
              unbedingt erforderliche Cookies oder ähnliche Technologien
              einsetzen, informieren wir Sie darüber gesondert und holen –
              soweit erforderlich – Ihre Einwilligung ein (Art. 6 Abs. 1 lit. a
              DSGVO).
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-charcoal mb-3">
              9. Speicherdauer
            </h2>
            <p>
              Wir speichern personenbezogene Daten nur so lange, wie es für die
              jeweiligen Verarbeitungszwecke erforderlich ist oder gesetzliche
              Aufbewahrungsfristen bestehen. Nach Wegfall des Zwecks bzw. Ablauf
              der Fristen werden die Daten gelöscht oder anonymisiert, sofern
              keine gesetzlichen Gründe einer Löschung entgegenstehen.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-charcoal mb-3">
              10. Ihre Rechte
            </h2>
            <p>Sie haben nach Maßgabe der gesetzlichen Vorschriften insbesondere das Recht:</p>
            <ul className="list-disc pl-5 mt-3 space-y-1">
              <li>auf Auskunft über Ihre gespeicherten Daten (Art. 15 DSGVO)</li>
              <li>auf Berichtigung unrichtiger Daten (Art. 16 DSGVO)</li>
              <li>auf Löschung (Art. 17 DSGVO)</li>
              <li>auf Einschränkung der Verarbeitung (Art. 18 DSGVO)</li>
              <li>auf Datenübertragbarkeit (Art. 20 DSGVO)</li>
              <li>auf Widerspruch gegen bestimmte Verarbeitungen (Art. 21 DSGVO)</li>
              <li>
                auf Widerruf einer erteilten Einwilligung mit Wirkung für die
                Zukunft (Art. 7 Abs. 3 DSGVO)
              </li>
            </ul>
            <p className="mt-3">
              Zur Ausübung Ihrer Rechte genügt eine formlose Mitteilung an{' '}
              <a
                href="mailto:datenschutz@tabo.li"
                className="text-accent hover:text-accent-hover transition-colors"
              >
                datenschutz@tabo.li
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-charcoal mb-3">
              11. Beschwerderecht
            </h2>
            <p>
              Sie haben das Recht, sich bei einer Aufsichtsbehörde über die
              Verarbeitung Ihrer personenbezogenen Daten zu beschweren. Für uns
              zuständig ist insbesondere:
            </p>
            <p className="mt-3">
              Datenschutzstelle Fürstentum Liechtenstein
              <br />
              Kirchstrasse 8
              <br />
              Postfach 684
              <br />
              9490 Vaduz
              <br />
              Liechtenstein
              <br />
              Website:{' '}
              <a
                href="https://www.datenschutzstelle.li"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:text-accent-hover transition-colors"
              >
                www.datenschutzstelle.li
              </a>
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-charcoal mb-3">
              12. Datensicherheit
            </h2>
            <p>
              Wir treffen angemessene technische und organisatorische Maßnahmen,
              um personenbezogene Daten gegen Verlust, Manipulation, unbefugten
              Zugriff und unberechtigte Weitergabe zu schützen. Dazu gehört
              insbesondere die verschlüsselte Übertragung über HTTPS/TLS. Ein
              absoluter Schutz kann trotz aller Sorgfalt nicht gewährleistet
              werden.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-charcoal mb-3">
              13. Änderungen dieser Datenschutzerklärung
            </h2>
            <p>
              Wir behalten uns vor, diese Datenschutzerklärung anzupassen, damit
              sie stets den aktuellen rechtlichen Anforderungen entspricht oder
              um Änderungen unserer Leistungen umzusetzen. Für Ihren erneuten
              Besuch gilt jeweils die aktuelle Fassung.
            </p>
          </section>
        </div>
      </main>

      <LegalFooter />
    </div>
  )
}
