
import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import useReveal from '../hooks/useReveal.js'
import { spotlightMove } from '../hooks/spotlight.js'

const services = [
  {
    index: '01',
    tag: 'Your Digital Presence',
    title: 'Website Development',
    text: 'Modern, responsive and search-friendly websites for businesses, startups, brands, service providers and digital platforms.',
    best: 'Business websites, landing pages, portals and online platforms.',
    points: ['Responsive Design', 'SEO-Friendly Structure', 'Performance Optimisation'],
  },
  {
    index: '02',
    tag: "Services at Your Customers' Fingertips",
    title: 'Mobile App Development',
    text: 'Android and iOS applications designed to deliver smooth, accessible and useful mobile experiences.',
    best: 'Customer applications, booking platforms and service applications.',
    points: ['Android and iOS', 'User-Friendly Interfaces', 'Secure Authentication'],
  },
  {
    index: '03',
    tag: 'Intelligent Workflows',
    title: 'AI Agents & Automation',
    text: 'AI-powered agents and automated workflows that can assist with customer queries, information processing, routine tasks and connected business operations.',
    best: 'Customer support, lead assistance, information processing and internal workflows.',
    points: ['Customised AI Workflows', 'Tool Integrations', 'Task Automation'],
  },
  {
    index: '04',
    tag: 'Better Business Operations',
    title: 'Custom Software & Business Systems',
    text: 'Purpose-built software, dashboards, admin panels and management systems that help businesses organise their operations and information.',
    best: 'Inventory management, billing, business administration and operational reporting.',
    points: ['Custom Dashboards', 'Role-Based Access', 'Scalable Architecture'],
  },
  {
    index: '05',
    tag: 'Beyond Development',
    title: 'Deployment & Technical Support',
    text: 'Testing, deployment, hosting configuration, maintenance and technical improvements to help your digital solutions remain useful after launch.',
    best: 'New applications, existing platforms and ongoing improvements.',
    points: ['Application Testing', 'Deployment Assistance', 'Maintenance & Updates'],
  },
]

const steps = [
  {
    title: 'Listen',
    text: 'We understand your business, requirements, customers and the problem you want to solve.',
  },
  {
    title: 'Plan',
    text: 'We define the scope, expected deliverables, timeline and project cost before development begins.',
  },
  {
    title: 'Design',
    text: 'We plan the user experience and application flow so the solution is clear and easy to use.',
  },
  {
    title: 'Build',
    text: 'We develop the solution in stages and test its functionality throughout the process.',
  },
  {
    title: 'Launch',
    text: 'We assist with deployment and discuss ongoing support and future improvements.',
  },
]

const marqueeItems = [
  'Websites',
  'Mobile Applications',
  'AI Agents',
  'Business Solutions',
  'Development & Support',
]

export default function Services() {
  useReveal()
  const gridRef = useRef(null)

  // Google indexing: exclude Services page from search results
  useEffect(() => {
    const robotsMeta = document.querySelector('meta[name="robots"]')
    const previousContent = robotsMeta?.getAttribute('content')

    if (robotsMeta) {
      robotsMeta.setAttribute('content', 'noindex, follow')
    }

    return () => {
      if (robotsMeta && previousContent !== null) {
        robotsMeta.setAttribute('content', previousContent)
      }
    }
  }, [])

  // Smoothly slide horizontal track when cursor moves towards the right side (near card 03) to reveal 04 and 05
  const handleGridPointerMove = (e) => {
    spotlightMove(e)
    const el = gridRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const relX = (e.clientX - rect.left) / rect.width
    const maxScroll = el.scrollWidth - el.clientWidth
    if (maxScroll <= 0) return

    if (relX > 0.62) {
      const factor = Math.min(1, (relX - 0.62) / 0.35)
      el.scrollTo({ left: factor * maxScroll, behavior: 'smooth' })
    } else if (relX < 0.28) {
      const factor = Math.max(0, relX / 0.28)
      el.scrollTo({ left: factor * (maxScroll * 0.2), behavior: 'smooth' })
    }
  }

  const handleGridWheel = (e) => {
    const el = gridRef.current
    if (!el) return
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX) && el.scrollWidth > el.clientWidth) {
      const atStart = el.scrollLeft <= 0
      const atEnd = Math.ceil(el.scrollLeft) >= el.scrollWidth - el.clientWidth
      if ((e.deltaY > 0 && !atEnd) || (e.deltaY < 0 && !atStart)) {
        el.scrollLeft += e.deltaY
      }
    }
  }

  return (
    <main>
      {/* ---------- HERO ---------- */}
      <section className="svc-hero">
        <div className="container">
          <p className="eyebrow" data-reveal>Our Services</p>
          <h1 className="svc-hero__title" data-reveal>
            Technology Solutions Built Around <em>Your Business.</em>
          </h1>
          <p className="svc-hero__text" data-reveal>
            From websites and mobile applications to AI agents, automation and custom business systems, we develop practical digital solutions that support your business goals.
          </p>
          <div className="svc-hero__actions" data-reveal>
            <Link to="/contact" className="btn btn--solid">
              Discuss Your Project <span className="btn__arrow">→</span>
            </Link>
            <Link to="/projects" className="btn btn--ghost">
              Explore Our Work
            </Link>
          </div>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee__track">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i}>
              {item}
              <i className="marquee__dot" />
            </span>
          ))}
        </div>
      </div>

      {/* ---------- SERVICE CARDS ---------- */}
      <section className="section">
        <div className="container">
          <div
            className="svc-grid"
            ref={gridRef}
            onPointerMove={handleGridPointerMove}
            onWheel={handleGridWheel}
          >
            {services.map((service, i) => (
              <article
                className="svc-card spot"
                key={service.title}
                data-reveal
                style={{ '--d': `${i * 100}ms` }}
                onPointerMove={spotlightMove}
              >
                <span className="svc-card__index">{service.index}</span>
                <p className="svc-card__tag">{service.tag}</p>
                <h2 className="svc-card__title">{service.title}</h2>
                <p className="svc-card__text">{service.text}</p>
                <p className="svc-card__best">
                  <span>Best for: </span>
                  {service.best}
                </p>
                <ul className="svc-card__points">
                  {service.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <span className="svc-card__line" aria-hidden="true" />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- READY-MADE VS CUSTOM COMPARISON ---------- */}
      <section className="svc-versus">
        <div className="container">
          <header className="svc-versus__head" data-reveal>
            <p className="eyebrow">Choosing the Right Approach</p>
            <h2 className="section__title">Ready-Made Software or Custom-Built Solutions?</h2>
          </header>

          <div className="svc-versus__grid">
            <article className="svc-side" data-reveal>
              <p className="svc-side__label">Ready-Made Software</p>
              <h3 className="svc-side__title">Standard Capabilities</h3>
              <dl>
                <div className="svc-side__row">
                  <dt>Initial Cost</dt>
                  <dd>Lower upfront setup cost with ongoing monthly or annual subscription fees.</dd>
                </div>
                <div className="svc-side__row">
                  <dt>Customisation</dt>
                  <dd>Configurable within preset templates; limited to vendor feature roadmaps.</dd>
                </div>
                <div className="svc-side__row">
                  <dt>Control &amp; Ownership</dt>
                  <dd>Hosted and managed by third-party vendors subject to their policy changes.</dd>
                </div>
                <div className="svc-side__row">
                  <dt>Best for</dt>
                  <dd>Standard business needs where pre-built workflows already match your requirements.</dd>
                </div>
              </dl>
            </article>

            <article className="svc-side svc-side--dark" data-reveal style={{ '--d': '120ms' }}>
              <p className="svc-side__label">Custom-Built Solutions</p>
              <h3 className="svc-side__title">Tailored to Your Operations</h3>
              <dl>
                <div className="svc-side__row">
                  <dt>Initial Cost</dt>
                  <dd>Dedicated development investment designed for long-term operational efficiency.</dd>
                </div>
                <div className="svc-side__row">
                  <dt>Customisation</dt>
                  <dd>Tailored directly around your organisation&apos;s specific workflows, data and integrations.</dd>
                </div>
                <div className="svc-side__row">
                  <dt>Control &amp; Ownership</dt>
                  <dd>Full ownership of application code, architecture and proprietary business data.</dd>
                </div>
                <div className="svc-side__row">
                  <dt>Best for</dt>
                  <dd>Workflows and operational requirements that standard off-the-shelf software cannot provide.</dd>
                </div>
              </dl>
            </article>
          </div>
        </div>
      </section>

      {/* ---------- DEVELOPMENT PROCESS ---------- */}
      <section className="section">
        <div className="container">
          <header data-reveal>
            <p className="eyebrow">How We Work</p>
            <h2 className="section__title">From First Discussion to Launch.</h2>
          </header>

          <div className="svc-process" data-reveal>
            <span className="svc-process__line" aria-hidden="true" />
            {steps.map((step, i) => (
              <div className="svc-step" key={step.title}>
                <span className="svc-step__dot">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="svc-step__title">{step.title}</h3>
                <p className="svc-step__text">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- CTA ---------- */}
      <section className="svc-cta">
        <div className="container svc-cta__inner" data-reveal>
          <h2 className="svc-cta__title">Not sure which service you need?</h2>
          <p className="section__text">
            Tell us about your business goals and technology requirements. We will discuss a suitable approach, with no obligation.
          </p>
          <Link to="/contact" className="btn btn--solid">
            Discuss Your Project <span className="btn__arrow">→</span>
          </Link>
        </div>
      </section>
    </main>
  )
}
