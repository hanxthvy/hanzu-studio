import type { CSSProperties, ReactNode } from 'react'
import {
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

type WhatsAppLinkProps = {
  message: string
  children: ReactNode
  className?: string
}

const WhatsAppLink = ({ message, children, className = 'btn' }: WhatsAppLinkProps) => (
  <a className={className} href={waLink(message)} target="_blank" rel="noopener noreferrer">
    {children}
  </a>
)

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div>
        <p className="eyebrow">{hero.eyebrow}</p>
        <h1 id="hero-title">
          {hero.headline.map((line, i) => (
            <span className="line" key={line}>
              <span style={{ '--i': i } as CSSProperties}>{line}</span>
            </span>
          ))}
        </h1>
        <p className="hero-lead">{hero.lead}</p>
        <div className="hero-actions">
          <WhatsAppLink className="btn btn-primary btn-lg" message={hero.primary.message}>
            {hero.primary.label}
          </WhatsAppLink>
          <a className="btn btn-lg" href={hero.secondary.href}>
            {hero.secondary.label}
          </a>
        </div>
      </div>

      <aside className="sheet" aria-label={hero.sheet.title}>
        <p className="sheet-title">{hero.sheet.title}</p>
        <dl>
          {hero.sheet.rows.map((row) => (
            <div className="sheet-row" key={row.label}>
              <dt className="sheet-label">{row.label}</dt>
              <span className="sheet-leader" aria-hidden="true" />
              <dd className="sheet-value">{row.value}</dd>
            </div>
          ))}
        </dl>
        <p className="sheet-foot">{hero.sheet.foot}</p>
      </aside>
    </section>
  )
}

export function Manifesto() {
  return (
    <section className="manifesto" aria-labelledby="prinsip-title">
      <div className="manifesto-inner">
        <p className="eyebrow">{manifesto.eyebrow}</p>
        <p className="manifesto-lead" id="prinsip-title">
          {manifesto.lead}
        </p>
        <div className="manifesto-body">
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
    <section className="section" id="layanan" aria-labelledby="layanan-title">
      <div className="section-head">
        <div>
          <p className="eyebrow">{services.eyebrow}</p>
          <h2 id="layanan-title">{services.title}</h2>
        </div>
        <p className="section-note">{services.note}</p>
      </div>
      <div>
        {services.items.map((item) => (
          <a
            className="ledger-row"
            key={item.name}
            href={waLink(item.message)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="ledger-name">{item.name}</span>
            <span className="ledger-desc">{item.desc}</span>
            <span className="ledger-price">
              {item.price}
              {item.suffix ? <small> {item.suffix}</small> : null}
            </span>
          </a>
        ))}
      </div>
    </section>
  )
}

export function Plans() {
  return (
    <section className="section" id="paket" aria-labelledby="paket-title">
      <div className="section-head">
        <div>
          <p className="eyebrow">{plans.eyebrow}</p>
          <h2 id="paket-title">{plans.title}</h2>
        </div>
        <p className="section-note">{plans.note}</p>
      </div>

      <div className="plans-grid">
        {plans.items.map((plan) => (
          <div className={`plan${plan.featured ? ' featured' : ''}`} key={plan.name}>
            <h3 className="plan-name">{plan.name}</h3>
            <p className="plan-for">{plan.for}</p>
            <p className="plan-price">{plan.price}</p>
            <p className="plan-duration">{plan.duration}</p>
            <ul className="plan-features">
              {plan.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
            <div className="plan-cta">
              <WhatsAppLink
                className="btn btn-block"
                message={`Halo, saya tertarik paket ${plan.name} (${plan.price}).`}
              >
                Ambil paket {plan.name}
              </WhatsAppLink>
            </div>
          </div>
        ))}
      </div>

      <div className="plan-common">
        {plans.common.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>
    </section>
  )
}

export function Projects() {
  if (!projects.length) return null
  return (
    <section className="section" id="kerja" aria-labelledby="kerja-title">
      <div className="section-head">
        <div>
          <p className="eyebrow">Kerja</p>
          <h2 id="kerja-title">Kerja terpilih</h2>
        </div>
      </div>
      <div>
        {projects.map((project) => (
          <a
            className="ledger-row"
            key={project.name}
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="ledger-name">{project.name}</span>
            <span className="ledger-desc">{project.type}</span>
            <span className="ledger-price">{project.year}</span>
          </a>
        ))}
      </div>
    </section>
  )
}

export function Process() {
  return (
    <section className="section" id="proses" aria-labelledby="proses-title">
      <div className="section-head">
        <div>
          <p className="eyebrow">{process.eyebrow}</p>
          <h2 id="proses-title">{process.title}</h2>
        </div>
        <p className="section-note">{process.note}</p>
      </div>
      <div className="steps">
        {process.steps.map((step, i) => (
          <div className="step" key={step.name}>
            <p className="step-num">{String(i + 1).padStart(2, '0')}</p>
            <h3>{step.name}</h3>
            <p>{step.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export function Faq() {
  return (
    <section className="section" id="tanya" aria-labelledby="tanya-title">
      <div className="section-head">
        <div>
          <p className="eyebrow">{faq.eyebrow}</p>
          <h2 id="tanya-title">{faq.title}</h2>
        </div>
      </div>
      <div className="faq-list">
        {faq.items.map((item) => (
          <details className="faq-item" key={item.q}>
            <summary>{item.q}</summary>
            <p>{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

export function Contact() {
  return (
    <section className="contact" id="kontak" aria-labelledby="kontak-title">
      <div className="contact-inner">
        <div>
          <p className="eyebrow">{contact.eyebrow}</p>
          <h2 id="kontak-title">
            {contact.title[0]}
            <span>{contact.title[1]}</span>
          </h2>
          <p className="contact-lead">{contact.lead}</p>
          <div className="contact-actions">
            <WhatsAppLink className="btn btn-primary btn-lg" message={contact.cta.message}>
              {contact.cta.label}
            </WhatsAppLink>
            <a className="link" href={contact.second.href}>
              {contact.second.label}
            </a>
          </div>
        </div>

        <dl className="contact-card">
          <div className="contact-row">
            <dt>WhatsApp</dt>
            <dd>
              <a
                href={waLink('Halo, saya mau tanya soal pembuatan website.')}
                target="_blank"
                rel="noopener noreferrer"
              >
                +{studio.whatsapp}
              </a>
            </dd>
          </div>
          <div className="contact-row">
            <dt>Email</dt>
            <dd>
              <a href={`mailto:${studio.email}`}>{studio.email}</a>
            </dd>
          </div>
          <div className="contact-row">
            <dt>Domisili</dt>
            <dd>{studio.city}</dd>
          </div>
          <div className="contact-row">
            <dt>Jam kerja</dt>
            <dd>{studio.hours}</dd>
          </div>
        </dl>
      </div>
    </section>
  )
}
