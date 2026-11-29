import type { ReactNode } from 'react'
import CurvedLoop from './components/CurvedLoop'
import {
  banner,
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
  return (
    <>
      <section
        aria-labelledby="hero-title"
        className="relative mx-auto flex min-h-[100svh] w-full flex-col items-center justify-center bg-[radial-gradient(90%_62%_at_50%_0%,rgb(255_255_255/0.055),rgb(10_10_10/0)_62%)] px-5 pt-[clamp(104px,15vh,148px)] pb-[clamp(3rem,9vh,5rem)] text-center sm:px-8"
      >
        <p className={`${eyebrow} text-body`}>{hero.eyebrow}</p>

        <h1
          id="hero-title"
          className="mt-5 max-w-[20ch] text-[clamp(2.35rem,6vw,5.5rem)] leading-[1.02] font-normal tracking-[-0.042em] text-ink [text-wrap:balance]"
        >
          {hero.headline.map((line, i) => (
            <span className="block overflow-hidden pb-[0.06em]" key={line}>
              <span
                className="block animate-rise"
                style={{ animationDelay: `${i * 90 + 40}ms` }}
              >
                {line}
              </span>
            </span>
          ))}
        </h1>

        <p className="mt-6 max-w-[50ch] animate-fade text-[1.0625rem] leading-relaxed text-body [animation-delay:450ms]">
          {hero.lead}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5 animate-fade [animation-delay:580ms]">
          <WhatsAppLink className={`${pillPrimary} ${pillLg}`} message={hero.primary.message}>
            {hero.primary.label}
          </WhatsAppLink>
          <a className={`${pillGhost} ${pillLg}`} href={hero.secondary.href} onClick={onAnchorClick}>
            {hero.secondary.label}
          </a>
        </div>
      </section>

      <section aria-label="Ringkasan kerja" className="border-t border-hairline">
        <dl className={`${wrap} grid grid-cols-2 lg:grid-cols-4`}>
          {hero.facts.map((fact, i) => (
            <div
              key={fact.label}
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
      <div className={`${wrap} py-[clamp(3rem,6vw,4.5rem)]`}>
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
      <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-5 border-b border-hairline pb-7">
        <div>
          <p className={`${eyebrow} text-mute`}>{services.eyebrow}</p>
          <h2 id="layanan-title" className={h2}>
            {services.title}
          </h2>
        </div>
        <p className={headNote}>{services.note}</p>
      </div>

      <div>
        {services.items.map((item) => (
          <a
            key={item.name}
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
  return (
    <section id="paket" aria-labelledby="paket-title" className={`${wrap} py-[clamp(3.5rem,6.5vw,5rem)]`}>
      <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-5 border-b border-hairline pb-7">
        <div>
          <p className={`${eyebrow} text-mute`}>{plans.eyebrow}</p>
          <h2 id="paket-title" className={h2}>
            {plans.title}
          </h2>
        </div>
        <p className={headNote}>{plans.note}</p>
      </div>

      <div className="mt-8 grid gap-4 lg:grid-cols-3">
        {plans.items.map((plan) => (
          <div
            key={plan.name}
            className={`flex flex-col rounded-lg border p-6 ${
              plan.featured ? 'border-ink bg-ink text-[rgb(10_10_10/0.68)]' : 'border-hairline bg-surface'
            }`}
          >
            <h3
              className={`text-2xl leading-tight tracking-[-0.02em] ${
                plan.featured ? 'text-canvas' : 'text-ink'
              }`}
            >
              {plan.name}
            </h3>
            <p
              className={`mt-2 text-sm leading-relaxed ${
                plan.featured ? 'text-[rgb(10_10_10/0.62)]' : 'text-mute'
              }`}
            >
              {plan.for}
            </p>
            <p
              className={`mt-7 font-mono text-[1.375rem] leading-none tracking-[-0.02em] tabular-nums ${
                plan.featured ? 'text-canvas' : 'text-ink'
              }`}
            >
              {plan.price}
            </p>
            <p
              className={`mt-2.5 font-mono text-xs uppercase tracking-[0.06em] ${
                plan.featured ? 'text-[rgb(10_10_10/0.5)]' : 'text-mute'
              }`}
            >
              {plan.duration}
            </p>

            <ul
              className={`mt-7 flex-1 border-t ${plan.featured ? 'border-canvas/15' : 'border-hairline'}`}
            >
              {plan.features.map((feature) => (
                <li
                  key={feature}
                  className={`relative border-b py-2.5 pl-4 text-sm leading-relaxed before:absolute before:top-[1.1em] before:left-0 before:h-px before:w-2 ${
                    plan.featured
                      ? 'border-canvas/15 text-[rgb(10_10_10/0.82)] before:bg-canvas/30'
                      : 'border-hairline text-body before:bg-white/30'
                  }`}
                >
                  {feature}
                </li>
              ))}
            </ul>

            <div className="mt-6">
              <WhatsAppLink
                className={`inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-full border px-4 py-2 text-sm transition-colors duration-200 ${
                  plan.featured
                    ? 'border-canvas/30 text-canvas hover:border-canvas/50 hover:bg-canvas/5'
                    : 'border-hairline-strong text-ink hover:border-white/45 hover:bg-surface-2'
                }`}
                message={`Halo, saya tertarik paket ${plan.name} (${plan.price}).`}
              >
                Ambil paket {plan.name}
              </WhatsAppLink>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap gap-x-7 gap-y-2 text-[0.8125rem] text-mute">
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
    <section id="kerja" aria-labelledby="kerja-title" className={`${wrap} py-[clamp(3.5rem,6.5vw,5rem)]`}>
      <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-5 border-b border-hairline pb-7">
        <div>
          <p className={`${eyebrow} text-mute`}>Kerja</p>
          <h2 id="kerja-title" className={h2}>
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
      <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-5 border-b border-hairline pb-7">
        <div>
          <p className={`${eyebrow} text-mute`}>{process.eyebrow}</p>
          <h2 id="proses-title" className={h2}>
            {process.title}
          </h2>
        </div>
        <p className={headNote}>{process.note}</p>
      </div>

      <div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {process.steps.map((step, i) => (
          <div key={step.name} className="border-t border-hairline pt-4">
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
      <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-5 border-b border-hairline pb-7">
        <div>
          <p className={`${eyebrow} text-mute`}>{faq.eyebrow}</p>
          <h2 id="tanya-title" className={h2}>
            {faq.title}
          </h2>
        </div>
      </div>

      <div className="max-w-[76ch] border-t border-hairline">
        {faq.items.map((item) => (
          <details key={item.q} className="group border-b border-hairline">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-base text-ink [&::-webkit-details-marker]:hidden">
              <span>{item.q}</span>
              <span className="relative h-3 w-3 shrink-0 text-mute" aria-hidden="true">
                <span className="absolute top-1/2 left-0 h-px w-3 -translate-y-1/2 bg-current" />
                <span className="absolute top-1/2 left-0 h-px w-3 -translate-y-1/2 rotate-90 bg-current transition-transform duration-200 group-open:rotate-0" />
              </span>
            </summary>
            <p className="max-w-[68ch] pb-6 text-[0.9375rem] leading-relaxed text-mute">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

export function Contact() {
  return (
    <section id="kontak" aria-labelledby="kontak-title" className="border-t border-hairline">
      <div
        aria-label={banner.label}
        className="w-full overflow-visible pt-[max(0.65rem,1.4vw)] pb-0 mb-[-4vw] [&>div]:min-h-0"
      >
        <CurvedLoop
          marqueeText={banner.text}
          separator={banner.separator}
          separatorColor="#ff7a17"
          shape="arc"
          curveAmount={95}
          speed={1.4}
          direction="left"
          fontSize={44}
          fontWeight={400}
          letterSpacing={-1}
          edgeFade={0.12}
          scrollBoost={1.2}
          interactive
          pauseOnHover={false}
          color="#ffffff"
          className="font-sans"
        />
      </div>

      <div
        className={`${wrap} grid gap-10 pt-[clamp(1rem,2.2vw,2rem)] pb-[clamp(3.5rem,7vw,6rem)] lg:grid-cols-[1.35fr_0.65fr] lg:gap-16`}
      >
        <div>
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

        <dl className="rounded-lg border border-hairline bg-surface px-5 py-2">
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
