
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import useReveal from '../hooks/useReveal.js'
import { spotlightMove } from '../hooks/spotlight.js'

// Genuine projects and internal development concepts.
// theme: 'paper' | 'forest' | 'lime' | 'split'
const projects = [
  {
    id: 1,
    type: 'Websites',
    status: 'In Development · Internal Product',
    theme: 'paper',
    mark: 'GB',
    title: 'GradBridge – Career & Educational Guidance Platform',
    client: 'VARKOD Internal Product',
    challenge:
      'Students frequently lack structured guidance to evaluate college eligibility, explore career roadmaps, and systematically monitor their learning progress.',
    built: [
      'College suggestions based on academic eligibility criteria',
      'Curated learning and language acquisition roadmaps',
      'Daily practice exercises and study milestone tracking',
      'Personalised student progress dashboard [CONFIRM]',
    ],
    stack: ['React', 'Vite', 'Node.js', 'PostgreSQL [CONFIRM]'],
  },
  {
    id: 2,
    type: 'AI Agents',
    status: 'In Development · Internal Project',
    theme: 'forest',
    mark: 'AI',
    title: 'Intelligent Query & Workflow Agent [CONFIRM]',
    client: 'VARKOD Internal Project',
    challenge:
      'Businesses frequently face high volume repetitive customer inquiries and manual data routing across tools, leading to communication bottlenecks.',
    built: [
      'Automated customer enquiry handling and categorization',
      'Structured information extraction and data routing',
      'Integration connectors for business communication tools [CONFIRM]',
      'Escalation alerts for administrative review',
    ],
    stack: ['Python [CONFIRM]', 'Node.js', 'Workflow Automation'],
  },
  {
    id: 3,
    type: 'Business Systems',
    status: 'In Development · Confidential Client',
    theme: 'lime',
    mark: 'BS',
    title: 'Operations Management System [CONFIRM]',
    client: 'Confidential Client',
    challenge:
      'Managing inventory, order tracking and team workflows via multiple disconnected spreadsheets led to reporting delays and operational friction.',
    built: [
      'Centralised operations dashboard with role-based access',
      'Real-time inventory tracking and order status workflows',
      'Automated status summaries and operational reports',
      'Secure database architecture with audit logging',
    ],
    stack: ['React', 'Node.js', 'Express', 'MySQL'],
  },
  {
    id: 4,
    type: 'Websites',
    status: 'In Development · Confidential Client',
    theme: 'split',
    mark: 'WP',
    title: 'Corporate Digital Presence Platform [CONFIRM]',
    client: 'Confidential Client',
    challenge:
      'The client required a modern, responsive website to clearly present their services to international business prospects and capture verified enquiries.',
    built: [
      'Responsive, multi-device interface with optimised loading speeds',
      'Structured service presentation and search-friendly architecture',
      'Validated client enquiry and lead capture flow',
      'Cross-platform performance and accessibility optimisation',
    ],
    stack: ['React', 'Vite', 'Modern CSS'],
  },
  {
    id: 5,
    type: 'Mobile Applications',
    status: 'In Development · Internal Concept',
    theme: 'paper',
    mark: 'MA',
    title: 'Client Service & Booking Mobile App [CONFIRM]',
    client: 'Internal Concept',
    challenge:
      'Service businesses require real-time appointment scheduling, booking confirmations, and direct customer notifications without manual coordination.',
    built: [
      'User-friendly booking and appointment calendar flow',
      'Push notification reminders for service confirmations',
      'Secure authentication and user profile management',
      'Cross-platform Android & iOS interface framework',
    ],
    stack: ['Mobile Framework [CONFIRM]', 'Node.js API'],
  },
]

const filters = [
  { value: 'All', label: 'All Work' },
  { value: 'Websites', label: 'Websites' },
  { value: 'Mobile Applications', label: 'Mobile Applications' },
  { value: 'AI Agents', label: 'AI Agents' },
  { value: 'Business Systems', label: 'Business Systems' },
]

export default function Projects() {
  useReveal()

  // Google indexing: exclude Projects page from search results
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

  const [filter, setFilter] = useState('All')
  const [openId, setOpenId] = useState(null)

  const visible = filter === 'All' ? projects : projects.filter((p) => p.type === filter)

  const changeFilter = (value) => {
    setFilter(value)
    setOpenId(null)
  }

  return (
    <main>
      {/* ---------- HERO ---------- */}
      <section className="pj-hero">
        <div className="container">
          <p className="eyebrow">Our Projects</p>
          <h1 className="pj-hero__title">
            Digital Solutions Taking Shape.
          </h1>
          <p className="pj-hero__text">
            Explore the software, applications and digital solutions we are developing, including internal products and client-focused projects.
          </p>
        </div>
      </section>

      {/* ---------- FILTER + GRID ---------- */}
      <section className="pj-list">
        <div className="container">
          <div className="pj-tabs" role="tablist">
            {filters.map((f) => (
              <button
                key={f.value}
                type="button"
                role="tab"
                aria-selected={filter === f.value}
                className={`pj-tab${filter === f.value ? ' is-active' : ''}`}
                onClick={() => changeFilter(f.value)}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="pj-grid">
            {visible.map((project, i) => {
              const isOpen = openId === project.id
              const isFeatured = filter === 'All' && i === 0

              return (
                <div
                  key={project.id}
                  className="pj-slot"
                  data-reveal
                  data-featured={isFeatured ? 'true' : undefined}
                  style={{ '--d': `${i * 100}ms` }}
                >
                  <article
                    className={`pc-card pc-card--${project.theme} spot${isOpen ? ' is-open' : ''}`}
                    onPointerMove={spotlightMove}
                  >
                    <header className="pc-head">
                      <span className="pc-chip">
                        {project.status}
                      </span>
                      <span className="pc-num">{String(project.id).padStart(2, '0')}</span>
                    </header>

                    <div className="pc-mark" aria-hidden="true">{project.mark}</div>

                    <div className="pc-body">
                      <h2 className="pc-title">{project.title}</h2>
                      <p className="pc-client">{project.client}</p>
                      <p className="pc-summary">{project.challenge}</p>

                      <div className="pc-more">
                        <div className="pc-more__inner">
                          <p className="pc-label">What We Are Building</p>
                          <ul className="pc-list">
                            {project.built.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                          <ul className="pc-tags">
                            {project.stack.map((tool) => (
                              <li key={tool}>{tool}</li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <button
                        type="button"
                        className="pc-toggle"
                        aria-expanded={isOpen}
                        onClick={() => setOpenId(isOpen ? null : project.id)}
                      >
                        {isOpen ? 'Close details' : 'Open details'}
                        <span aria-hidden="true">→</span>
                      </button>
                    </div>
                  </article>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ---------- CTA ---------- */}
      <section className="pj-cta">
        <div className="container pj-cta__inner" data-reveal>
          <h2 className="pj-cta__title">Have a Project in Mind?</h2>
          <p className="section__text">
            Tell us about your business challenge or technology idea. Let&apos;s discuss a practical solution and the next steps.
          </p>
          <Link to="/contact" className="btn btn--solid">
            Discuss Your Project <span className="btn__arrow">→</span>
          </Link>
        </div>
      </section>
    </main>
  )
}
