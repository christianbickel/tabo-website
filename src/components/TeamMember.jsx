import { useEffect, useLayoutEffect } from 'react'
import { ArrowLeft, Download, Mail, Phone } from 'lucide-react'
import Navbar from './Navbar'
import Footer from './Footer'

const defaultTitle = 'Tabo GmbH – Beratung, Beteiligungen & Software'
const defaultDescription =
  'Beratung, Beteiligungen & Software. Innovation aus dem Herzen Liechtensteins: Tabo investiert in nachhaltige Unternehmen, berät und entwickelt moderne Software.'

const member = {
  slug: 'christian-bickel',
  name: 'Christian Bickel',
  suffix: 'MBA',
  role: 'Co-Founder',
  photo: '/images/christian-bickel.png',
  linkedin: 'https://www.linkedin.com/in/bickelchristian/',
  email: 'christian@tabo.li',
  phone: '+43 660 5280444',
  phoneHref: 'tel:+436605280444',
  vcf: '/vcf/christian-bickel.vcf',
  title: 'Christian Bickel – Tabo GmbH',
  description:
    'Christian Bickel, MBA, Co-Founder der Tabo GmbH. Kontakt für Beratung, Beteiligungen und Software.',
}

function setMeta(selector, attribute, value) {
  const element = document.head.querySelector(selector)
  if (element) {
    element.setAttribute(attribute, value)
  }
}

export default function TeamMember() {
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [])

  useEffect(() => {
    const previousTitle = document.title
    const description = document.head.querySelector('meta[name="description"]')
    const previousDescription = description?.getAttribute('content') ?? defaultDescription
    const canonicalUrl = `https://www.tabo.li/team/${member.slug}`

    document.title = member.title
    description?.setAttribute('content', member.description)
    setMeta('meta[property="og:title"]', 'content', member.title)
    setMeta('meta[property="og:description"]', 'content', member.description)
    setMeta('meta[property="og:url"]', 'content', canonicalUrl)
    setMeta('meta[property="og:type"]', 'content', 'profile')
    setMeta('meta[property="og:image"]', 'content', `https://www.tabo.li${member.photo}`)
    setMeta('meta[property="og:image:secure_url"]', 'content', `https://www.tabo.li${member.photo}`)
    setMeta('meta[property="og:image:alt"]', 'content', member.name)
    setMeta('meta[name="twitter:title"]', 'content', member.title)
    setMeta('meta[name="twitter:description"]', 'content', member.description)
    setMeta('meta[name="twitter:image"]', 'content', `https://www.tabo.li${member.photo}`)

    let canonical = document.head.querySelector('link[rel="canonical"]')
    const createdCanonical = !canonical
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.setAttribute('rel', 'canonical')
      document.head.appendChild(canonical)
    }
    const previousCanonical = canonical.getAttribute('href')
    canonical.setAttribute('href', canonicalUrl)

    return () => {
      document.title = previousTitle || defaultTitle
      description?.setAttribute('content', previousDescription)
      setMeta('meta[property="og:title"]', 'content', 'Tabo – Beratung, Beteiligungen & Software')
      setMeta('meta[property="og:description"]', 'content', defaultDescription)
      setMeta('meta[property="og:url"]', 'content', 'https://www.tabo.li/')
      setMeta('meta[property="og:type"]', 'content', 'website')
      setMeta('meta[property="og:image"]', 'content', 'https://www.tabo.li/og-image.png')
      setMeta('meta[property="og:image:secure_url"]', 'content', 'https://www.tabo.li/og-image.png')
      setMeta(
        'meta[property="og:image:alt"]',
        'content',
        'Tabo – Beratung, Beteiligungen & Software'
      )
      setMeta('meta[name="twitter:title"]', 'content', 'Tabo – Beratung, Beteiligungen & Software')
      setMeta('meta[name="twitter:description"]', 'content', defaultDescription)
      setMeta('meta[name="twitter:image"]', 'content', 'https://www.tabo.li/og-image.png')
      if (createdCanonical) {
        canonical.remove()
      } else if (previousCanonical) {
        canonical.setAttribute('href', previousCanonical)
      }
    }
  }, [])

  return (
    <div className="min-h-screen bg-white text-charcoal">
      <Navbar />
      <main className="max-w-6xl mx-auto px-6 pt-32 pb-24">
        <a
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-charcoal/70 hover:text-charcoal transition-colors"
        >
          <ArrowLeft size={16} />
          Zurück
        </a>

        <div className="mt-12 grid md:grid-cols-2 gap-12 items-start">
          <div className="relative aspect-[807/860] rounded-2xl overflow-hidden bg-[#0b0d12]">
            <img
              src={member.photo}
              alt={member.name}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>

          <div>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-charcoal">
              {member.name}
              <span className="text-charcoal/50">, {member.suffix}</span>
            </h1>
            <p className="mt-2 text-lg md:text-xl font-medium text-accent">{member.role}</p>

            <div className="mt-8 flex items-center gap-5">
              <a
                href={member.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-charcoal/50 hover:text-accent transition-colors"
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
              <a
                href={`mailto:${member.email}`}
                aria-label={member.email}
                className="text-charcoal/50 hover:text-accent transition-colors"
              >
                <Mail size={22} />
              </a>
              <a
                href={member.phoneHref}
                aria-label={member.phone}
                className="text-charcoal/50 hover:text-accent transition-colors"
              >
                <Phone size={22} />
              </a>
            </div>

            <a
              href={member.vcf}
              download
              className="mt-8 inline-flex items-center gap-2 rounded-full border border-accent px-6 py-3 text-sm font-medium text-accent hover:bg-accent hover:text-white transition-colors"
            >
              <Download size={18} />
              Kontakt herunterladen
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
