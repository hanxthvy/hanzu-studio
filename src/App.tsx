import { useEffect, useState } from 'react'
import { projects, studio, waLink } from './content'
import { Contact, Faq, Hero, Manifesto, Plans, Process, Projects, Services } from './sections'

type NavItem = { label: string; href: string }

const navItems: NavItem[] = [
  { label: 'Layanan', href: '#layanan' },
  { label: 'Paket', href: '#paket' },
  ...(projects.length ? [{ label: 'Kerja', href: '#kerja' }] : []),
  { label: 'Proses', href: '#proses' },
  { label: 'Tanya jawab', href: '#tanya' },
]

const ctaMessage = 'Halo, saya mau konsultasi pembuatan website.'
const [firstWord, ...restWords] = studio.name.split(' ')
const lastWord = restWords.join(' ')

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <a className="skip" href="#konten">
        Lompat ke konten
      </a>

      <header className="site-header">
        <div className="header-inner">
          <a className="wordmark" href="#atas" onClick={closeMenu}>
            {firstWord} <span className="soft">{lastWord}</span>
          </a>

          <nav className="nav" aria-label="Navigasi utama">
            {navItems.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <a className="btn" href={waLink(ctaMessage)} target="_blank" rel="noopener noreferrer">
              Konsultasi
            </a>
            <button
              type="button"
              className="menu-toggle"
              aria-expanded={menuOpen}
              aria-controls="menu-ponsel"
              aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span className="bars" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="mobile-nav" id="menu-ponsel" data-open={menuOpen}>
          <ul>
            {navItems.map((item) => (
              <li key={item.href}>
                <a href={item.href} onClick={closeMenu}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            className="btn btn-primary btn-block"
            href={waLink(ctaMessage)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMenu}
          >
            Konsultasi gratis
          </a>
        </div>
      </header>

      <main id="konten">
        <div id="atas" />
        <Hero />
        <Manifesto />
        <Services />
        <Plans />
        <Projects />
        <Process />
        <Faq />
        <Contact />
      </main>

      <footer className="footer">
        <p>
          {studio.name} · Jasa pembuatan website · {new Date().getFullYear()}
        </p>
        <nav aria-label="Navigasi kaki">
          <a href="#layanan">Layanan</a>
          <a href="#paket">Paket</a>
          <a href="#tanya">Tanya jawab</a>
          <a href="#kontak">Kontak</a>
        </nav>
      </footer>
    </>
  )
}

export default App
