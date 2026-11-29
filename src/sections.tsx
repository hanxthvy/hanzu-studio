import { useRef } from 'react'
import type { ReactNode } from 'react'
import FaqItem from './FaqItem'
import FoldText from './components/FoldText'
import { useHeroIntro } from './lib/motion'
import {
  contact,
  faq,
  hero,
  manifesto,
  plans,
  process,
  proof,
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
        className="relative mx-auto flex min-h-[100svh] w-full flex-col items-center justify-center bg-[radial-gradient(90%_62%_at_50%_0%,rgb(255_255_255/0.055),rgb(10_10_10/0)_62%)] px-5 pt-[clamp(104px,15vh,148px)] pb-[clamp(3rem,9vh,5rem)] text-center sm:px-8"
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

      {/* Desktop: tabel perbandingan */}
      <div data-reveal className="mt-8 hidden overflow-hidden rounded-lg border border-hairline lg:block">
        <table className="w-full border-collapse text-left">
          <caption className="sr-only">Perbandingan tiga paket pembuatan website</caption>
          <thead>
            <tr>
              <th scope="col" className="w-[26%] border-b border-hairline px-5 py-5 align-bottom">
                <span className="font-mono text-[0.6875rem] uppercase tracking-[0.1em] text-mute">
                  Yang kamu dapat
                </span>
              </th>
              {plans.items.map((plan, i) => (
                <th
                  key={plan.name}
                  scope="col"
                  className={`w-[24.6%] border-b border-l px-5 py-5 align-bottom ${
                    i === featuredIndex
                      ? 'border-white/15 bg-ink text-canvas'
                      : 'border-hairline bg-surface'
                  }`}
                >
                  <span className="block text-xl leading-tight tracking-[-0.02em]">{plan.name}</span>
                  <span
                    className={`mt-1.5 block text-xs leading-snug ${
                      i === featuredIndex ? 'text-[rgb(10_10_10/0.62)]' : 'text-mute'
                    }`}
                  >
                    {plan.for}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {plans.compare.map((row) => (
              <tr key={row.label}>
                <th
                  scope="row"
                  className={`border-b border-hairline px-5 py-3.5 text-left text-sm font-normal ${
                    row.strong ? 'text-ink' : 'text-mute'
                  }`}
                >
                  {row.label}
                </th>
                {row.values.map((value, i) => (
                  <td
                    key={`${row.label}-${i}`}
                    className={`border-b border-l px-5 py-3.5 font-mono text-sm tabular-nums ${
                      i === featuredIndex
                        ? 'border-white/15 bg-ink text-[rgb(10_10_10/0.85)]'
                        : 'border-hairline text-body'
                    } ${row.strong ? 'text-base' : ''}`}
                  >
                    <span className={i === featuredIndex && row.strong ? 'text-canvas' : undefined}>
                      {value}
                    </span>
                  </td>
                ))}
              </tr>
            ))}
            <tr>
              <td className="px-5 py-5" />
              {plans.items.map((plan, i) => (
                <td
                  key={`cta-${plan.name}`}
                  className={`border-l px-5 py-5 ${
                    i === featuredIndex ? 'border-white/15 bg-ink' : 'border-hairline bg-surface'
                  }`}
                >
                  <WhatsAppLink
                    className={`inline-flex min-h-10 w-full items-center justify-center rounded-full border px-4 py-2 text-sm transition-colors duration-200 ${
                      i === featuredIndex
                        ? 'border-canvas/30 text-canvas hover:border-canvas/50 hover:bg-canvas/5'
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

      {/* Ponsel: satu blok per paket */}
      <div data-reveal-group className="mt-8 grid gap-4 lg:hidden">
        {plans.items.map((plan, i) => (
          <div
            key={plan.name}
            data-reveal-item
            className={`rounded-lg border p-5 ${
              i === featuredIndex ? 'border-ink bg-ink text-[rgb(10_10_10/0.82)]' : 'border-hairline bg-surface'
            }`}
          >
            <h3 className={`text-xl leading-tight ${i === featuredIndex ? 'text-canvas' : 'text-ink'}`}>
              {plan.name}
            </h3>
            <p className={`mt-1 text-sm ${i === featuredIndex ? 'text-[rgb(10_10_10/0.62)]' : 'text-mute'}`}>
              {plan.for}
            </p>
            <dl className="mt-4 border-t border-white/10">
              {plans.compare.map((row) => (
                <div
                  key={`${plan.name}-${row.label}`}
                  className={`flex items-baseline justify-between gap-4 border-b py-2.5 text-sm ${
                    i === featuredIndex ? 'border-canvas/15' : 'border-hairline'
                  }`}
                >
                  <dt className={i === featuredIndex ? 'text-[rgb(10_10_10/0.6)]' : 'text-mute'}>{row.label}</dt>
                  <dd
                    className={`text-right font-mono tabular-nums ${
                      i === featuredIndex ? 'text-canvas' : 'text-body'
                    }`}
                  >
                    {row.values[i]}
                  </dd>
                </div>
              ))}
            </dl>
            <WhatsAppLink
              className={`mt-4 inline-flex min-h-10 w-full items-center justify-center rounded-full border px-4 py-2 text-sm transition-colors duration-200 ${
                i === featuredIndex
                  ? 'border-canvas/30 text-canvas hover:border-canvas/50 hover:bg-canvas/5'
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

export function Proof() {
  return (
    <section id="kerja" aria-labelledby="kerja-title" className={`${wrap} py-[clamp(3.5rem,6.5vw,5rem)]`}>
      <div data-reveal className="flex flex-wrap items-end justify-between gap-x-12 gap-y-5 border-b border-hairline pb-7">
        <div>
          <p className={`${eyebrow} text-mute`}>{proof.eyebrow}</p>
          <h2 id="kerja-title" className={h2}>
            {proof.title}
          </h2>
        </div>
        <p className={headNote}>{proof.lead}</p>
      </div>

      <div data-reveal-group className="mt-8 grid gap-4 lg:grid-cols-[1.65fr_0.85fr]">
        {proof.shots.map((shot, i) => (
          <figure
            key={shot.src}
            data-reveal-item
            className={`overflow-hidden rounded-lg border border-hairline bg-surface ${
              i === 0 ? '' : 'lg:row-span-1'
            }`}
          >
            <div className="flex items-center gap-2 border-b border-hairline px-4 py-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
              <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
              <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
              <span className="ml-2 truncate font-mono text-[0.6875rem] uppercase tracking-[0.08em] text-mute">
                {shot.label}
              </span>
            </div>
            <img
              src={shot.src}
              alt={`Tangkapan layar ${shot.label}`}
              width={i === 0 ? 1440 : 390}
              height={i === 0 ? 900 : 844}
              loading="lazy"
              className={`w-full object-cover object-top ${i === 0 ? 'aspect-[16/10]' : 'aspect-[4/5] lg:mt-0'}`}
            />
          </figure>
        ))}
      </div>

      <p data-reveal className="mt-4 text-[0.8125rem] text-mute">
        {proof.note}
      </p>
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
