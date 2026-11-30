
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import useReveal from '../hooks/useReveal.js'
import { spotlightMove } from '../hooks/spotlight.js'

const marqueeItems = [
  'Websites',
  'Mobile Applications',
  'AI Agents',
  'Automation',
  'Business Systems',
  'Custom Software',
  'Digital Solutions',
]

const services = [
  {
    title: 'Websites',
    text: 'Professional, responsive and search-friendly websites that present your business clearly and turn visitors into enquiries.',
    tags: ['Responsive Design', 'SEO-Friendly', 'Performance'],
    size: 'wide',
  },
  {
    title: 'Mobile Applications',
    text: 'Android and iOS applications that make your services accessible through smooth and user-friendly digital experiences.',
    tags: ['Android', 'iOS'],
    size: 'narrow',
  },
  {
    title: 'AI Agents & Automation',
    text: 'Intelligent AI agents and automated workflows that assist with customer interactions, repetitive tasks and business processes.',
    tags: ['AI Agents', 'Workflow Automation'],
    size: 'narrow',
  },
  {
    title: 'Custom Software & Business Systems',
    text: "Custom applications, dashboards and management systems designed around your organisation's specific workflows and operational needs.",
    tags: ['Custom Software', 'Dashboards', 'Business Systems'],
    size: 'wide',
  },
]

// theme: 'cream' | 'dark' | 'outline' (picks the card colours in home-pillars.css)
const pillars = [
  {
    theme: 'cream',
    title: 'Built Around Your Business',
    text: 'We understand your requirements and build solutions around your goals, customers and everyday operations.',
  },
  {
    theme: 'dark',
    title: 'Practical Technology',
    text: 'We focus on useful, maintainable solutions that address real business challenges without unnecessary complexity.',
  },
  {
    theme: 'outline',
    title: 'Clear Communication',
    text: 'Transparent project discussions, clear expectations and regular updates keep you informed throughout development.',
  },
]

// Genuine projects and internal development concepts.
const showcase = [
  {
    mark: 'GB',
    type: 'Product · In Development',
    title: 'GradBridge',
    line: 'An educational and career guidance platform designed to help students explore college opportunities, discover learning pathways and track their academic progress.',
    visual: 'a',
  },
  {
    mark: 'AI',
    type: 'Internal Project · In Development',
    title: 'AI Workflow & Task Agent [CONFIRM]',
    line: 'Intelligent AI-assisted workflow system designed to automate customer enquiries, data extraction and routine business processes.',
    visual: 'b',
  },
  {
    mark: 'BS',
    type: 'Internal Project · In Development',
    title: 'Custom Business Operations Dashboard [CONFIRM]',
    line: 'Purpose-built management platform for real-time inventory tracking, role-based administration and operational reporting.',
    visual: 'c',
  },
  {
    mark: 'CC',
    type: 'Confidential Client · In Development',
    title: 'Commercial Web Platform [CONFIRM]',
    line: 'Responsive, performance-optimised web presence engineered for clear service presentation and customer enquiry generation.',
    visual: 'd',
  },
]

const Arrow = () => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M7 17L17 7M9 7h8v8"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

export default function Home() {
  useReveal()
  const visualRef = useRef(null)

  // Gentle 3D tilt of the logo that follows the mouse (desktop only)
  const handlePointerMove = (e) => {
    const el = visualRef.current
    if (!el) return

    const rect = el.getBoundingClientRect()

    if (!rect.width || !rect.height) return

    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5

    el.style.setProperty('--ry', `${(x * 14).toFixed(2)}deg`)
    el.style.setProperty('--rx', `${(-y * 12).toFixed(2)}deg`)
  }

  const handlePointerLeave = () => {
    const el = visualRef.current
    if (!el) return

    el.style.setProperty('--rx', '0deg')
    el.style.setProperty('--ry', '0deg')
  }

  return (
    <main>
      {/* ---------- HERO ---------- */}
      <section className="hero" id="top">
        <div className="container hero__grid">
          <div className="hero__copy">
            <p className="eyebrow hero__eyebrow">
              VARKOD SOFTWARE SOLUTIONS
            </p>

            <h1 className="hero__title">
              <span className="line">
                <span style={{ '--i': 0 }}>Technology</span>
              </span>
              <span className="line">
                <span style={{ '--i': 1 }}>solutions for a</span>
              </span>
              <span className="line">
                <span style={{ '--i': 2 }}>
                  <em>smarter business.</em>
                </span>
              </span>
            </h1>

            <p className="hero__lead">
              We build custom websites, mobile applications, AI agents and digital business systems that help companies modernise operations, automate tasks and grow with confidence.
            </p>

            <div className="hero__actions">
              <Link to="/contact" className="btn btn--solid">
                Discuss Your Project <span className="btn__arrow">→</span>
              </Link>

              <Link to="/services" className="btn btn--ghost">
                Explore Our Solutions
              </Link>
            </div>

            <ul className="hero__meta">
              <li>Websites &amp; Mobile Apps</li>
              <li>AI Agents &amp; Automation</li>
              <li>Custom Business Software</li>
            </ul>
          </div>

          <div
            className="hero__visual"
            ref={visualRef}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
          >
            <div className="hero__halo" aria-hidden="true" />

            <div className="hero__logo-float">
              <img
                className="hero__logo"
                src="/assets/images/varkod-logo.png"
                alt="VARKOD logo"
                width="602"
                height="396"
                loading="eager"
                decoding="async"
                fetchPriority="high"
              />

              <div className="hero__logo-caption">
                <span className="hero__logo-divider" aria-hidden="true" />
                <p className="hero__logo-tagline hero__logo-tagline--primary">
                  Software Solutions Private Limited
                </p>
                <p className="hero__logo-tagline hero__logo-tagline--secondary">
                  One Bond · One Vision
                </p>
              </div>
            </div>

            <div className="hero__badge" aria-hidden="true">
              <svg className="hero__badge-ring" viewBox="0 0 200 200">
                <defs>
                  <path
                    id="badge-circle"
                    d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0"
                  />
                </defs>
                <text>
                  <textPath
                    href="#badge-circle"
                    textLength="486"
                    lengthAdjust="spacing"
                  >
                    VARKOD SOFTWARE SOLUTIONS • TECHNOLOGY SOLUTIONS •
                  </textPath>
                </text>
              </svg>

              <svg
                className="hero__badge-arrow"
                viewBox="0 0 24 24"
                fill="none"
              >
                <path
                  d="M7 17L17 7M9 7h8v8"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- MARQUEE ---------- */}
      <div className="marquee" aria-hidden="true">
        <div className="marquee__track">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={`${item}-${i}`}>
              {item}
              <i className="marquee__dot" />
            </span>
          ))}
        </div>
      </div>

      {/* ---------- SERVICES (bento cards) ---------- */}
      <section className="section" id="services">
        <div className="container">
          <header className="section__head" data-reveal>
            <p className="eyebrow">What We Build</p>
            <h2 className="section__title">
              Digital Solutions for
              <br />
              Modern Businesses.
            </h2>
          </header>

          <div className="bento">
            {services.map((service, i) => (
              <article
                key={service.title}
                className={`bento__card bento__card--${service.size} spot`}
                data-reveal
                style={{ '--d': `${i * 120}ms` }}
                onPointerMove={spotlightMove}
              >
                <div className="bento__top">
                  <span className="bento__index">0{i + 1}</span>
                  <span className="bento__arrow">
                    <Arrow />
                  </span>
                </div>

                <h3 className="bento__title">{service.title}</h3>
                <p className="bento__text">{service.text}</p>

                <ul className="bento__tags">
                  {service.tags.map((tag) => (
                    <li className="bento__tag" key={tag}>
                      {tag}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- WHY VARKOD (cards) ---------- */}
      <section className="section section--split" id="why">
        <div className="container">
          <div data-reveal>
            <p className="eyebrow">Why VARKOD</p>
            <h2 className="section__title">
              Why Businesses
              <br />
              Choose VARKOD
            </h2>
          </div>

          <div className="pillar-grid">
            {pillars.map((pillar, i) => (
              <article
                className={`pillar-card pillar-card--${pillar.theme} spot`}
                key={pillar.title}
                data-reveal
                style={{ '--d': `${i * 140}ms` }}
                onPointerMove={spotlightMove}
              >
                <span className="pillar-card__num">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="pillar-card__title">{pillar.title}</h3>
                <p className="pillar-card__text">{pillar.text}</p>
                <span className="pillar-card__bar" aria-hidden="true" />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- FEATURED WORK SHOWCASE (horizontal track) ---------- */}
      <section className="showcase" id="projects">
        <div className="container">
          <header className="showcase__head" data-reveal>
            <div>
              <p className="eyebrow">Our Work</p>
              <h2 className="section__title">
                Technology Ideas
                <br />
                Taking Shape.
              </h2>
            </div>

            <Link to="/projects" className="showcase__all">
              View All Projects <span>→</span>
            </Link>
          </header>

          <div
            className="showcase__track"
            role="list"
            aria-label="Featured projects"
          >
            {showcase.map((project, i) => (
              <article
                key={project.title}
                role="listitem"
                className="showcase__card"
                data-reveal
                style={{ '--d': `${i * 120}ms` }}
              >
                <div
                  className={`showcase__visual showcase__visual--${project.visual}`}
                  aria-hidden="true"
                >
                  <span className="showcase__mark">{project.mark}</span>
                </div>

                <div className="showcase__body">
                  <p className="showcase__type">{project.type}</p>
                  <h3 className="showcase__title">{project.title}</h3>
                  <p className="showcase__line">{project.line}</p>
                </div>
              </article>
            ))}
          </div>

          <p className="showcase__hint" aria-hidden="true">
            Scroll sideways to see more →
          </p>
        </div>
      </section>

      {/* ---------- CALL TO ACTION ---------- */}
      <section className="cta" id="contact">
        <div className="container cta__inner" data-reveal>
          <p className="eyebrow">Let&apos;s Build Something Useful</p>

          <h2 className="cta__title">
            Have an Idea?
            <br />
            Let&apos;s Turn It Into Reality.
          </h2>

          <p className="section__text">
            Tell us about your business challenge or technology idea. Let&apos;s discuss a practical solution and the next steps.
          </p>

          <div className="cta__actions">
            <Link to="/contact" className="btn btn--solid">
              Start a Project <span className="btn__arrow">→</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
