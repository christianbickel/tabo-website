import { ExternalLink } from 'lucide-react'

const projects = [
  {
    name: 'Consolidate',
    url: 'https://www.consolidate.eu',
    logo: '/logos/consolidate.svg',
    logoBg: 'bg-charcoal',
    description:
      'Software-Plattform, die Kommunikation, Projekte, CRM, Dokumente und Kalender in einer zentralen, KI-unterstützten Lösung für den Mittelstand vereint.',
  },
  {
    name: 'GlessHub',
    url: 'https://www.glesshub.at',
    logo: '/logos/glesshub.png',
    logoBg: 'bg-[#30501D]',
    description:
      'Coworking-Space in Lustenau, Vorarlberg — flexible Arbeitsplätze, private Büros, Seminar- und Meetingräume mit einer aktiven Community.',
  },
  {
    name: 'Cater.Work',
    url: 'https://cater.work',
    logo: '/logos/caterwork.png',
    logoBg: 'bg-white',
    logoWordmark: 'cater.work',
    logoWordmarkClass: 'text-[#232323]',
    description:
      'Plattform für die Catering-Branche, die es ermöglicht, Personal und Events in Minuten zu organisieren — automatisierte Personalplanung statt WhatsApp-Chaos.',
  },
  {
    name: 'BookForm',
    url: 'https://bookform.eu',
    logo: '/logos/bookform.png',
    logoBg: 'bg-[#f4f7f9]',
    description:
      'Online-Formulare und Terminbuchung für Websites — ohne Code, einbettbar als iFrame oder Link, inklusive Kalender-Anbindung und mehrsprachiger Oberfläche.',
  },
  {
    name: 'Tabo.Media',
    url: 'https://tabo.media',
    logo: null,
    logoBg: 'bg-[#141414]',
    logoWordmark: 'tabo.media',
    logoWordmarkClass: 'text-white',
    logoSubtitle: 'Betriebliche Bildung',
    description:
      'Lernplattform für Teams: Kurse, Videos, Dokumente, Live-Termine und Zertifikate — klar geführt, messbar und im eigenen Corporate Design.',
  },
  {
    name: 'Softomat',
    url: 'https://softomat.eu',
    logo: '/logos/softomat.png',
    logoBg: 'bg-[#dfe6ea]',
    description:
      'Web-Software nach Maß zum verbindlichen Fixpreis — schnell geliefert, ohne laufende Lizenzkosten und sicher in der EU gehostet.',
  },
]

export default function Projects() {
  const openInNewTab = (event, url) => {
    event.preventDefault()
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
    <section id="about" className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <p className="text-sm font-medium tracking-widest uppercase text-charcoal/40 mb-4">
          Portfolio
        </p>
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-charcoal mb-16">
          Aktuelle Projekte & Beteiligungen
        </h2>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
          {projects.map(({ name, url, logo, logoBg, logoWordmark, logoWordmarkClass, logoSubtitle, description }) => (
            <a
              key={name}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(event) => openInNewTab(event, url)}
              className="group bg-white rounded-2xl border border-gray-100 hover:border-gray-200 transition-all hover:shadow-lg overflow-hidden flex flex-col"
            >
              {/* Logo area */}
              <div className={`${logoBg} h-32 flex items-center justify-center p-6`}>
                {logoWordmark ? (
                  <div className="flex items-center gap-3">
                    {logo && (
                      <img
                        src={logo}
                        alt=""
                        className="h-14 w-14 object-contain"
                      />
                    )}
                    <div className="text-left">
                      <span className={`block text-2xl font-semibold tracking-tight leading-none ${logoWordmarkClass || 'text-white'}`}>
                        {logoWordmark}
                      </span>
                      {logoSubtitle && (
                        <span className="mt-1.5 block text-xs text-white/55">
                          {logoSubtitle}
                        </span>
                      )}
                    </div>
                  </div>
                ) : logo ? (
                  <img
                    src={logo}
                    alt={name}
                    className="max-h-10 max-w-[200px] object-contain"
                  />
                ) : (
                  <span className="text-2xl font-bold text-white tracking-tight">
                    {name}
                  </span>
                )}
              </div>

              {/* Content */}
              <div className="p-8 flex-1 flex flex-col">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-semibold text-charcoal">
                    {name}
                  </h3>
                  <ExternalLink
                    size={16}
                    className="text-charcoal/30 group-hover:text-accent transition-colors"
                  />
                </div>
                <p className="text-charcoal/60 leading-relaxed text-sm">
                  {description}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
