import { projects, studio, waLink } from './content'
import GlassSurface from './components/GlassSurface'
import MobileTabs from './MobileTabs'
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
  return (
    <>
      <a className="skip" href="#konten">
        Lompat ke konten
      </a>

      <header className="site-header">
        <div className="header-wrap">
          <GlassSurface
            className="header-glass"
            width="100%"
            height={62}
            borderRadius={31}
            distortionScale={-180}
            displace={0.5}
            backgroundOpacity={0.1}
            saturation={1.1}
          >
            <div className="header-inner">
              <a className="wordmark" href="#atas">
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
              </div>
            </div>
          </GlassSurface>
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

      <MobileTabs />
    </>
  )
}

export default App
