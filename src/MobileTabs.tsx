import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import type { ReactElement } from 'react'
import GlassSurface from './components/GlassSurface'
import { onAnchorClick } from './scroll'

type Tab = {
  label: string
  href: string
  icon: ReactElement
}

const iconProps = {
  width: 19,
  height: 19,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
}

const tabs: Tab[] = [
  {
    label: 'Layanan',
    href: '#layanan',
    icon: (
      <svg {...iconProps}>
        <rect x="3.5" y="3.5" width="7" height="7" rx="1.5" />
        <rect x="13.5" y="3.5" width="7" height="7" rx="1.5" />
        <rect x="3.5" y="13.5" width="7" height="7" rx="1.5" />
        <rect x="13.5" y="13.5" width="7" height="7" rx="1.5" />
      </svg>
    ),
  },
  {
    label: 'Paket',
    href: '#paket',
    icon: (
      <svg {...iconProps}>
        <path d="M12 3.5 20.5 8 12 12.5 3.5 8 12 3.5Z" />
        <path d="M3.5 12 12 16.5 20.5 12" />
        <path d="M3.5 16 12 20.5 20.5 16" />
      </svg>
    ),
  },
  {
    label: 'Proses',
    href: '#proses',
    icon: (
      <svg {...iconProps}>
        <path d="M4 7h11" />
        <path d="M4 12h7" />
        <path d="M4 17h4" />
        <path d="M16 15.5 19.5 12 16 8.5" />
      </svg>
    ),
  },
  {
    label: 'Tanya',
    href: '#tanya',
    icon: (
      <svg {...iconProps}>
        <circle cx="12" cy="12" r="8.5" />
        <path d="M9.8 9.4a2.3 2.3 0 1 1 3.1 2.2c-.7.3-.9.8-.9 1.5" />
        <path d="M12 16.4v.1" />
      </svg>
    ),
  },
]

const sectionIds = tabs.map((tab) => tab.href.slice(1))

export default function MobileTabs() {
  const [active, setActive] = useState('')

  useEffect(() => {
    const targets = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el))

    if (!targets.length) return

    let last = 0

    const measure = () => {
      const line = window.innerHeight * 0.45
      const current = targets.find((el) => {
        const rect = el.getBoundingClientRect()
        return rect.top <= line && rect.bottom > line
      })
      if (current) setActive(current.id)
      else if (window.scrollY < window.innerHeight * 0.6) setActive('')
    }

    const onScroll = () => {
      const now = performance.now()
      if (now - last < 80) return
      last = now
      measure()
    }

    measure()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <div className="fixed inset-x-3 bottom-[calc(12px+env(safe-area-inset-bottom,0px))] z-[60] md:hidden">
      <GlassSurface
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
        <nav aria-label="Navigasi bagian" className="flex h-full w-full items-stretch gap-0.5">
          {tabs.map((tab) => {
            const isActive = active === tab.href.slice(1)
            return (
              <a
                key={tab.href}
                href={tab.href}
                onClick={onAnchorClick}
                aria-current={isActive ? 'true' : undefined}
                className={`relative flex min-w-0 flex-1 flex-col items-center justify-center gap-[3px] rounded-full text-[0.625rem] leading-none tracking-[0.02em] transition-colors ${
                  isActive ? 'text-ink' : 'text-mute hover:text-body'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="tab-highlight"
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full bg-white/10"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  />
                )}
                <span className="relative">{tab.icon}</span>
                <span className="relative">{tab.label}</span>
              </a>
            )
          })}
        </nav>
      </GlassSurface>
    </div>
  )
}
