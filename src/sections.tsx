import { useRef } from 'react'
import type { ReactNode } from 'react'
import FaqItem from './FaqItem'
import FoldText from './components/FoldText'
import { useHeroIntro } from './lib/motion'
import {
  about,
  contact,
  faq,
  hero,
  manifesto,
  plans,
  process,
  projects,
  services,
  studio,
  waLink,
} from './content'
import { onAnchorClick } from './scroll'
import { eyebrow, h2, link, pillGhost, pillLg, pillPrimary, wrap } from './ui'

type WhatsAppLinkProps = {
  message: string
  children: ReactNode
  className?: string
}

const WhatsAppLink = ({ message, children, className = '' }: WhatsAppLinkProps) => (
  <a className={className} href={waLink(message)} target="_blank" rel="noopener noreferrer">
    {children}
  </a>
)

const headNote = 'max-w-[38ch] text-sm leading-relaxed text-mute'

const dashMarker =
  'relative pl-4 before:absolute before:top-[0.72em] before:left-0 before:h-px before:w-2 before:bg-white/30'

export function Hero() {
  const scope = useRef<HTMLElement | null>(null)
  useHeroIntro(scope)

  return (
    <>
      <section
        ref={scope}
        aria-labelledby="hero-title"
        className="relative mx-auto flex min-h-[100svh] w-full flex-col items-center justify-center bg-[radial-gradient(90%_62%_at_50%_0%,rgb(255_255_255/0.055),rgb(10_10_10/0)_62%)] px-5 pt-14 pb-[clamp(3rem,9vh,5rem)] text-center sm:px-8 md:pt-[clamp(104px,15vh,148px)]"
      >
        <p data-hero-eyebrow className={`${eyebrow} text-body`}>{hero.eyebrow}</p>

        <h1 id="hero-title" className="mt-5 w-full max-w-[70rem] text-ink">
          <FoldText
            text={hero.headline.join('\n')}
            splitBy="char"
            hinge="top"
            foldStyle="paper"
            trigger="mount"
            foldAngle={92}
            duration={0.5}
            stagger={0.028}
            staggerFrom="start"
            ease="power3.out"
            loopDelay={1.4}
            hoverRefold
            refoldRadius={150}
            refoldAngle={45}
            perspective={700}
            creaseShading={0.55}
            fontSize="clamp(1.8rem,6vw,5.5rem)"
            fontWeight={400}
            color="#ffffff"
            className="block !leading-[1.05] !tracking-[-0.035em]"
          />
        </h1>

        <p data-hero-fade className="mt-6 max-w-[50ch] text-[1.0625rem] leading-relaxed text-body">
          {hero.lead}
        </p>

        <div data-hero-fade className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
          <WhatsAppLink className={`${pillPrimary} ${pillLg}`} message={hero.primary.message}>
            {hero.primary.label}
          </WhatsAppLink>
          <a className={`${pillGhost} ${pillLg}`} href={hero.secondary.href} onClick={onAnchorClick}>
            {hero.secondary.label}
          </a>
        </div>
      </section>

      <section aria-label="Ringkasan kerja" className="border-t border-hairline">
        <dl data-reveal-group className={`${wrap} grid grid-cols-2 lg:grid-cols-4`}>
          {hero.facts.map((fact, i) => (
            <div
              key={fact.label}
              data-reveal-item
              className={`border-hairline py-5 pr-4 lg:border-l lg:border-t-0 lg:px-6 lg:pr-6 lg:first:border-l-0 lg:first:pl-0 lg:last:pr-0 ${
                i < 2 ? '' : 'border-t'
              }`}
            >
              <dt className="font-mono text-[0.6875rem] uppercase tracking-[0.1em] text-mute">
                {fact.label}
              </dt>
              <dd className="mt-2.5 font-mono text-[0.9375rem] leading-snug text-ink tabular-nums">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>
        <p className={`${wrap} pt-1 pb-7 text-center text-xs leading-relaxed text-mute`}>
          {hero.foot}
        </p>
      </section>
    </>
  )
}

export function Manifesto() {
  return (
    <section aria-labelledby="prinsip-title" className="border-y border-hairline">
      <div data-reveal className={`${wrap} py-[clamp(3rem,6vw,4.5rem)]`}>
        <p className={`${eyebrow} text-mute`}>{manifesto.eyebrow}</p>
        <p
          id="prinsip-title"
          className="mt-5 max-w-[32ch] text-[clamp(1.5rem,3.2vw,2.5rem)] leading-[1.2] tracking-[-0.025em] text-ink [text-wrap:balance]"
        >
          {manifesto.lead}
        </p>
        <div className="mt-7 grid max-w-[80ch] gap-x-12 gap-y-3.5 text-[0.9375rem] leading-relaxed text-mute lg:grid-cols-2">
          {manifesto.body.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Services() {
  return (
    <section
      id="layanan"
      aria-labelledby="layanan-title"
      className={`${wrap} py-[clamp(3.5rem,6.5vw,5rem)]`}
    >
      <div data-reveal className="flex flex-wrap items-end justify-between gap-x-12 gap-y-5 border-b border-hairline pb-7">
        <div>
          <p className={`${eyebrow} text-mute`}>{services.eyebrow}</p>
          <h2 id="layanan-title" className={h2}>
            {services.title}
          </h2>
        </div>
        <p className={headNote}>{services.note}</p>
      </div>

      <div data-reveal-group>
        {services.items.map((item) => (
          <a
            key={item.name}
            data-reveal-item
            href={waLink(item.message)}
            target="_blank"
            rel="noopener noreferrer"
            className="grid items-baseline gap-x-10 gap-y-1.5 rounded-lg border-b border-hairline px-3 py-6 transition-colors hover:bg-surface-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)_auto]"
          >
            <span className="text-lg leading-snug tracking-[-0.01em] text-ink">{item.name}</span>
            <span className="max-w-[52ch] text-sm leading-relaxed text-mute">{item.desc}</span>
            <span className="font-mono text-sm whitespace-nowrap text-ink tabular-nums lg:text-right">
              {item.price}
              {item.suffix ? <span className="text-xs text-mute"> {item.suffix}</span> : null}
            </span>
          </a>
        ))}
      </div>
    </section>
  )
}

export function Plans() {
  const featuredIndex = plans.items.findIndex((plan) => plan.featured)
  const mobileRows = plans.compare.filter((row) => row.mobile)
  const value = (row: { values: string[] }, i: number) => row.values[i]

  return (
    <section id="paket" aria-labelledby="paket-title" className={`${wrap} py-[clamp(3.5rem,6.5vw,5rem)]`}>
      <div data-reveal className="flex flex-wrap items-end justify-between gap-x-12 gap-y-5 border-b border-hairline pb-7">
        <div>
          <p className={`${eyebrow} text-mute`}>{plans.eyebrow}</p>
          <h2 id="paket-title" className={h2}>
            {plans.title}
          </h2>
        </div>
        <p className={headNote}>{plans.note}</p>
      </div>

      {/* Desktop */}
      <div data-reveal className="mt-4 hidden lg:block">
        <table className="w-full table-fixed border-collapse text-left">
          <caption className="sr-only">Perbandingan tiga paket pembuatan website</caption>
          <thead>
            <tr>
              <th scope="col" className="w-[22%] pt-7 pb-6 align-bottom">
                <span className="font-mono text-[0.6875rem] uppercase tracking-[0.1em] text-mute">
                  Yang kamu dapat
                </span>
              </th>
              {plans.items.map((plan, i) => (
                <th
                  key={plan.name}
                  scope="col"
                  className="w-[26%] px-5 pt-7 pb-6 align-bottom"
                  aria-current={i === featuredIndex ? 'true' : undefined}
                >
                  <span
                    className={`block font-mono text-[0.6875rem] uppercase tracking-[0.1em] ${
                      i === featuredIndex ? 'text-accent' : 'text-mute'
                    }`}
                  >
                    {i === featuredIndex ? 'Paling pas' : 'Paket'}
                  </span>
                  <span className="mt-2 block text-xl leading-tight tracking-[-0.02em] text-ink">
                    {plan.name}
                  </span>
                  <span className="mt-3 block font-mono text-lg leading-none text-ink tabular-nums">
                    {plan.price}
                  </span>
                  <span className="mt-2 block text-xs text-mute">{plan.duration}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {plans.compare
              .filter((row) => !row.strong)
              .map((row) => (
                <tr key={row.label} className="border-t border-hairline">
                  <th scope="row" className="py-3.5 pr-4 text-left text-sm font-normal text-mute">
                    {row.label}
                  </th>
                  {plans.items.map((plan, i) => (
                    <td
                      key={`${row.label}-${plan.name}`}
                      className={`px-5 py-3.5 text-sm ${
                        i === featuredIndex
                          ? 'bg-white/[0.045] text-ink'
                          : 'text-body'
                      }`}
                    >
                      {value(row, i)}
                    </td>
                  ))}
                </tr>
              ))}
            <tr className="border-t border-hairline">
              <td className="py-5" />
              {plans.items.map((plan, i) => (
                <td key={`cta-${plan.name}`} className={`px-5 pb-6 ${i === featuredIndex ? 'bg-white/[0.045]' : ''}`}>
                  <WhatsAppLink
                    className={`inline-flex min-h-10 w-full items-center justify-center rounded-full border px-4 py-2 text-sm transition-colors duration-200 ${
                      i === featuredIndex
                        ? 'border-ink bg-ink text-canvas hover:border-[#fafaf7] hover:bg-[#fafaf7]'
                        : 'border-hairline-strong text-ink hover:border-white/45 hover:bg-surface-2'
                    }`}
                    message={`Halo, saya tertarik paket ${plan.name} (${plan.price}).`}
                  >
                    Pilih {plan.name}
                  </WhatsAppLink>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      {/* Ponsel */}
      <div data-reveal-group className="mt-6 grid gap-3 lg:hidden">
        {plans.items.map((plan, i) => (
          <div
            key={plan.name}
            data-reveal-item
            className={`rounded-lg border p-5 ${
              i === featuredIndex ? 'border-white/25 bg-surface-2' : 'border-hairline bg-surface'
            }`}
          >
            <div className="flex items-baseline justify-between gap-3">
              <h3 className="text-lg leading-tight text-ink">{plan.name}</h3>
              <span className="font-mono text-base text-ink tabular-nums">{plan.price}</span>
            </div>
            <p className="mt-1 text-sm text-mute">{plan.for}</p>
            <ul className="mt-4 border-t border-hairline">
              {mobileRows.map((row) => (
                <li
                  key={`${plan.name}-${row.label}`}
                  className="flex items-baseline justify-between gap-4 border-b border-hairline py-2.5 text-sm"
                >
                  <span className="text-mute">{row.label}</span>
                  <span className="text-right text-body">{value(row, i)}</span>
                </li>
              ))}
            </ul>
            <WhatsAppLink
              className={`mt-4 inline-flex min-h-10 w-full items-center justify-center rounded-full border px-4 py-2 text-sm transition-colors duration-200 ${
                i === featuredIndex
                  ? 'border-ink bg-ink text-canvas hover:border-[#fafaf7] hover:bg-[#fafaf7]'
                  : 'border-hairline-strong text-ink hover:border-white/45 hover:bg-surface-2'
              }`}
              message={`Halo, saya tertarik paket ${plan.name} (${plan.price}).`}
            >
              Pilih {plan.name}
            </WhatsAppLink>
          </div>
        ))}
      </div>

      <p data-reveal className="mt-6 text-sm text-body">
        {plans.doubt}{' '}
        <a className="underline decoration-white/35 underline-offset-[0.25em] hover:decoration-white" href="#kontak">
          Tanya dulu
        </a>
      </p>

      <div data-reveal className="mt-4 flex flex-wrap gap-x-7 gap-y-2 text-[0.8125rem] text-mute">
        {plans.common.map((item) => (
          <span key={item} className={dashMarker}>
            {item}
          </span>
        ))}
      </div>
    </section>
  )
}

export function Projects() {
  if (!projects.length) return null
  return (
    <section id="proyek" aria-labelledby="proyek-title" className={`${wrap} py-[clamp(3.5rem,6.5vw,5rem)]`}>
      <div data-reveal className="flex flex-wrap items-end justify-between gap-x-12 gap-y-5 border-b border-hairline pb-7">
        <div>
          <p className={`${eyebrow} text-mute`}>Kerja</p>
          <h2 id="proyek-title" className={h2}>
            Kerja terpilih
          </h2>
        </div>
      </div>
      <div>
        {projects.map((project) => (
          <a
            key={project.name}
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="grid items-baseline gap-x-10 gap-y-1.5 rounded-lg border-b border-hairline px-3 py-6 transition-colors hover:bg-surface-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)_auto]"
          >
            <span className="text-lg leading-snug tracking-[-0.01em] text-ink">{project.name}</span>
            <span className="max-w-[52ch] text-sm leading-relaxed text-mute">{project.type}</span>
            <span className="font-mono text-sm whitespace-nowrap text-ink tabular-nums lg:text-right">
              {project.year}
            </span>
          </a>
        ))}
      </div>
    </section>
  )
}

export function Process() {
  return (
    <section
      id="proses"
      aria-labelledby="proses-title"
      className={`${wrap} py-[clamp(3.5rem,6.5vw,5rem)]`}
    >
      <div data-reveal className="flex flex-wrap items-end justify-between gap-x-12 gap-y-5 border-b border-hairline pb-7">
        <div>
          <p className={`${eyebrow} text-mute`}>{process.eyebrow}</p>
          <h2 id="proses-title" className={h2}>
            {process.title}
          </h2>
        </div>
        <p className={headNote}>{process.note}</p>
      </div>

      <div data-reveal-group className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {process.steps.map((step, i) => (
          <div key={step.name} data-reveal-item className="border-t border-hairline pt-4">
            <p className="font-mono text-xs tracking-[0.12em] text-accent tabular-nums">
              {String(i + 1).padStart(2, '0')}
            </p>
            <h3 className="mt-4 text-xl leading-tight tracking-[-0.02em] text-ink">{step.name}</h3>
            <p className="mt-2.5 text-sm leading-relaxed text-mute">{step.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export function Faq() {
  return (
    <section id="tanya" aria-labelledby="tanya-title" className={`${wrap} py-[clamp(3.5rem,6.5vw,5rem)]`}>
      <div data-reveal className="flex flex-wrap items-end justify-between gap-x-12 gap-y-5 border-b border-hairline pb-7">
        <div>
          <p className={`${eyebrow} text-mute`}>{faq.eyebrow}</p>
          <h2 id="tanya-title" className={h2}>
            {faq.title}
          </h2>
        </div>
        <p className={headNote}>{faq.note}</p>
      </div>

      <div data-reveal-group className="max-w-[76ch] border-t border-hairline">
        {faq.items.map((item) => (
          <div data-reveal-item key={item.q}>
            <FaqItem q={item.q} a={item.a} />
          </div>
        ))}
      </div>
    </section>
  )
}

export function About() {
  return (
    <section aria-labelledby="tentang-title" className="border-t border-hairline">
      <div
        data-reveal
        className={`${wrap} grid gap-8 py-[clamp(3rem,5.5vw,4.5rem)] lg:grid-cols-[0.85fr_1.15fr] lg:gap-16`}
      >
        <div>
          <p className={`${eyebrow} text-mute`}>{about.eyebrow}</p>
          <h2
            id="tentang-title"
            className="mt-3 text-[clamp(1.6rem,2.8vw,2.3rem)] leading-[1.1] tracking-[-0.028em] text-ink"
          >
            {about.title}
          </h2>
        </div>
        <div>
          <p className="max-w-[54ch] text-base leading-relaxed text-body">{about.body}</p>
          <p className="mt-4 max-w-[54ch] text-sm leading-relaxed text-mute">{about.fact}</p>
          <a
            className="mt-4 inline-block text-sm text-ink underline decoration-white/35 underline-offset-[0.3em] transition-colors hover:decoration-white"
            href={about.link.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {about.link.label}
          </a>
        </div>
      </div>
    </section>
  )
}

export function Contact() {
  return (
    <section id="kontak" aria-labelledby="kontak-title" className="border-t border-hairline">
      <div
        className={`${wrap} grid gap-10 py-[clamp(3.5rem,7vw,6rem)] lg:grid-cols-[1.35fr_0.65fr] lg:gap-16`}
      >
        <div data-reveal>
          <p className={`${eyebrow} text-mute`}>{contact.eyebrow}</p>
          <h2
            id="kontak-title"
            className="mt-4 text-[clamp(2rem,4.4vw,3.5rem)] leading-[1.05] tracking-[-0.03em] text-ink"
          >
            {contact.title[0]}
            <span className="block text-mute">{contact.title[1]}</span>
          </h2>
          <p className="mt-6 max-w-[44ch] text-base leading-relaxed text-body">{contact.lead}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
            <WhatsAppLink className={`${pillPrimary} ${pillLg}`} message={contact.cta.message}>
              {contact.cta.label}
            </WhatsAppLink>
            <a className={link} href={contact.second.href}>
              {contact.second.label}
            </a>
          </div>
        </div>

        <dl data-reveal className="rounded-lg border border-hairline bg-surface px-5 py-2">
          <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-hairline py-3.5 last:border-0">
            <dt className="font-mono text-[0.6875rem] uppercase tracking-[0.1em] text-mute">WhatsApp</dt>
            <dd className="text-sm text-ink">
              <a
                className={link}
                href={waLink('Halo, saya mau tanya soal pembuatan website.')}
                target="_blank"
                rel="noopener noreferrer"
              >
                +{studio.whatsapp}
              </a>
            </dd>
          </div>
          <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-hairline py-3.5 last:border-0">
            <dt className="font-mono text-[0.6875rem] uppercase tracking-[0.1em] text-mute">Email</dt>
            <dd className="text-sm text-ink">
              <a className={link} href={`mailto:${studio.email}`}>
                {studio.email}
              </a>
            </dd>
          </div>
          <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-hairline py-3.5 last:border-0">
            <dt className="font-mono text-[0.6875rem] uppercase tracking-[0.1em] text-mute">Domisili</dt>
            <dd className="text-sm text-ink">{studio.city}</dd>
          </div>
          <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-hairline py-3.5 last:border-0">
            <dt className="font-mono text-[0.6875rem] uppercase tracking-[0.1em] text-mute">Jam kerja</dt>
            <dd className="text-sm text-ink">{studio.hours}</dd>
          </div>
        </dl>
      </div>
    </section>
  )
}
