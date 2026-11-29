import { projects, studio, waLink } from './content'
import GlassSurface from './components/GlassSurface'
import MobileTabs from './MobileTabs'
import { Contact, Faq, Hero, Manifesto, Plans, Process, Proof, Projects, Services } from './sections'
import { useScrollReveal } from './lib/motion'
import { onAnchorClick } from './scroll'
import { pillGhost, pillSm, wrap } from './ui'

type NavItem = { label: string; href: string }

const navItems: NavItem[] = [
  { label: 'Layanan', href: '#layanan' },
  { label: 'Bukti', href: '#kerja' },
  { label: 'Paket', href: '#paket' },
  ...(projects.length ? [{ label: 'Kerja', href: '#kerja' }] : []),
  { label: 'Proses', href: '#proses' },
  { label: 'Tanya jawab', href: '#tanya' },
]

const ctaMessage = 'Halo, saya mau konsultasi pembuatan website.'
const [firstWord, ...restWords] = studio.name.split(' ')
const lastWord = restWords.join(' ')

function App() {
  useScrollReveal()

  return (
    <>
      <a
        href="#konten"
        onClick={onAnchorClick}
        className="sr-only rounded-full bg-ink px-4 py-2 text-sm text-canvas focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-[100]"
      >
        Lompat ke konten
      </a>

      <header className="fixed inset-x-0 top-0 z-[60] flex justify-center px-4 pt-3.5">
        <div className="mx-auto w-full max-w-[1120px]">
          <GlassSurface
            className="w-full"
            width="100%"
            height={76}
            borderRadius={38}
            distortionScale={70}
            displace={0.5}
            backgroundOpacity={0.1}
            greenOffset={5}
            blueOffset={10}
            saturation={1.1}
          >
            <div className="flex h-full w-full items-center justify-between gap-6 px-2">
              <a href="#atas" onClick={onAnchorClick} className="text-base whitespace-nowrap text-ink">
                {firstWord} <span className="text-mute">{lastWord}</span>
              </a>

              <nav aria-label="Navigasi utama" className="hidden items-center gap-7 md:flex">
                {navItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={onAnchorClick}
                    className="py-1 text-sm text-body transition-colors hover:text-ink"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>

              <a
                className={`${pillGhost} ${pillSm} shrink-0`}
                href={waLink(ctaMessage)}
                target="_blank"
                rel="noopener noreferrer"
              >
                Konsultasi
              </a>
            </div>
          </GlassSurface>
        </div>
      </header>

      <main id="konten">
        <div id="atas" />
        <Hero />
        <Proof />
        <Manifesto />
        <Services />
        <Plans />
        <Projects />
        <Process />
        <Faq />
        <Contact />
      </main>

      <footer className="border-t border-hairline">
        <div
          className={`${wrap} flex flex-col gap-3 pt-8 pb-[calc(116px+env(safe-area-inset-bottom,0px))] text-[0.8125rem] text-mute sm:flex-row sm:items-baseline sm:justify-between md:pb-8`}
        >
          <p>
            {studio.name} · Jasa pembuatan website · {new Date().getFullYear()}
          </p>
          <nav aria-label="Navigasi kaki" className="flex flex-wrap gap-6">
            <a className="transition-colors hover:text-ink" href="#layanan" onClick={onAnchorClick}>
              Layanan
            </a>
            <a className="transition-colors hover:text-ink" href="#paket" onClick={onAnchorClick}>
              Paket
            </a>
            <a className="transition-colors hover:text-ink" href="#tanya" onClick={onAnchorClick}>
              Tanya jawab
            </a>
            <a className="transition-colors hover:text-ink" href="#kontak" onClick={onAnchorClick}>
              Kontak
            </a>
          </nav>
        </div>
      </footer>

      <MobileTabs />
    </>
  )
}

export default App
