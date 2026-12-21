import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Impressum from './components/Impressum'
import Datenschutz from './components/Datenschutz'
import Avv from './components/Avv'
import Blog from './components/Blog'
import BlogArticle from './components/BlogArticle'
import TeamMember from './components/TeamMember'

function normalizePath(pathname) {
  if (!pathname || pathname === '/') return '/'
  return pathname.replace(/\/+$/, '') || '/'
}

function getLocation() {
  return {
    path: normalizePath(window.location.pathname),
    hash: window.location.hash,
  }
}

function isStandalonePage(hash) {
  return (
    hash === '#impressum' ||
    hash === '#datenschutz' ||
    hash === '#avv' ||
    hash === '#blog' ||
    hash.startsWith('#blog/')
  )
}

function App() {
  const [location, setLocation] = useState(getLocation)
  const { path, hash: page } = location

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }
    const onLocationChange = () => setLocation(getLocation())
    window.addEventListener('hashchange', onLocationChange)
    window.addEventListener('popstate', onLocationChange)
    return () => {
      window.removeEventListener('hashchange', onLocationChange)
      window.removeEventListener('popstate', onLocationChange)
    }
  }, [])

  useEffect(() => {
    if (path !== '/') return

    if (isStandalonePage(page) || page === '' || page === '#') {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
      return
    }

    const id = page.startsWith('#') ? page.slice(1) : ''
    document.getElementById(id)?.scrollIntoView()
  }, [path, page])

  if (path === '/team/christian-bickel') {
    return <TeamMember />
  }

  if (page === '#impressum') {
    return <Impressum />
  }

  if (page === '#datenschutz') {
    return <Datenschutz />
  }

  if (page === '#avv') {
    return <Avv />
  }

  if (page === '#blog') {
    return <Blog />
  }

  if (page.startsWith('#blog/')) {
    const slug = decodeURIComponent(page.slice('#blog/'.length))
    return <BlogArticle slug={slug} />
  }

  return (
    <div className="min-h-screen bg-white text-charcoal">
      <Navbar />
      <Hero />
      <Services />
      <Projects />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
