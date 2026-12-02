
import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { founders } from '../config.js'

const bigNames = ['KAVIN', 'RAAGUL', 'VAISHNAVA', 'RITHIK']

const missionVision = [
  {
    label: 'Our mission',
    text: 'To develop reliable, useful and accessible technology solutions that help businesses address real challenges and operate more effectively.',
  },
  {
    label: 'Our vision',
    text: 'To become a trusted technology partner for businesses seeking meaningful digital transformation and long-term innovation.',
  },
]

const values = ['Ownership', 'Clarity', 'Quality', 'Long-Term Thinking']

const strengths = [
  {
    title: 'One Team, Every Technology',
    text: 'Websites, mobile apps, AI agents and custom software under one roof, so your project never gets passed between vendors.',
  },
  {
    title: 'Clear Ownership',
    text: 'Every project has a named lead, defined responsibilities and regular progress updates in plain language.',
  },
  {
    title: 'Built to Last',
    text: 'Secure, well-structured solutions designed for real daily use, with support and improvements after launch.',
  },
]

export default function About() {
  useEffect(() => {
    // Google indexing: exclude the About page from search results
    const meta = document.createElement('meta')
    meta.name = 'robots'
    meta.content = 'noindex, follow'
    document.head.appendChild(meta)

    // Existing reveal animation
    const targets = document.querySelectorAll('[data-reveal]')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' },
    )

    targets.forEach((el) => observer.observe(el))

    return () => {
      observer.disconnect()
      document.head.removeChild(meta)
    }
  }, [])

  return (
    <main className="about">
      {/* ---------- HERO ---------- */}
      <section className="about-hero">
        <div className="container about-hero__grid">
          <div className="about-hero__copy">
            <p className="eyebrow about-hero__eyebrow">About VARKOD</p>
            <h1 className="about-hero__title">
              Building Technology
              <br />
              With Purpose.
            </h1>
            <p className="about-hero__lead">
              VARKOD Software Solutions develops websites, mobile applications,
              AI agents and digital business systems for organisations looking to
              modernise and grow.
            </p>
          </div>

          <div className="about-hero__visual" aria-hidden="true">
            <span className="about-hero__glow" />
            <span className="about-hero__ring" />
            <span className="about-hero__slash" />
            <span className="about-hero__slash about-hero__slash--b" />
            <img
              className="about-hero__mark"
              src="/assets/images/varkod-logo.png"
              alt=""
            />
          </div>
        </div>
      </section>

      {/* ---------- STORY ---------- */}
      <section className="about-section">
        <div className="container about-story">
          <header data-reveal>
            <p className="eyebrow">Our Story</p>
            <h2 className="about-title">
              Building Solutions With Purpose and Clarity.
            </h2>
          </header>

          <div className="about-story__text" data-reveal>
            <p>
              VARKOD Software Solutions is a technology-focused company
              developing digital products and custom solutions for businesses.
              Our work spans software development, web and mobile applications,
              AI agents and business automation.
            </p>
            <p>
              We approach each project by understanding its purpose, identifying
              the right technology and building solutions with clarity, usability
              and maintainability in mind.
            </p>
            <p>
              Our focus extends beyond writing code. We value clear communication,
              responsible development and continuous improvements that help
              clients make the most of their technology.
            </p>
          </div>
        </div>
      </section>

      {/* ---------- MISSION, VISION, VALUES ---------- */}
      <section className="about-section about-section--tint">
        <div className="container">
          <div className="about-cards">
            {missionVision.map((item, i) => (
              <article
                className="about-card"
                key={item.label}
                data-reveal
                style={{ '--d': `${i * 120}ms` }}
              >
                <p className="about-card__label">{item.label}</p>
                <p className="about-card__text">{item.text}</p>
              </article>
            ))}

            <article
              className="about-card"
              data-reveal
              style={{ '--d': '240ms' }}
            >
              <p className="about-card__label">Our values</p>
              <ul className="values">
                {values.map((value) => (
                  <li key={value}>{value}</li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* ---------- FOUNDERS ---------- */}
      <section className="about-section" id="team">
        <div className="container">
          <header className="about-team__head" data-reveal>
            <p className="eyebrow">The team</p>
            <h2 className="about-title">Meet the four founders</h2>
            <p className="about-text">
              Each founder brings a different background and a clear area of
              responsibility.
            </p>
          </header>

          <div className="about-team">
            {founders.map((founder, i) => (
              <article
                className="profile"
                key={founder.photo}
                data-reveal
              >
                <p className="profile__bigname" aria-hidden="true">
                  {bigNames[i]}
                </p>

                <div className="profile__body">
                  <div className="profile__left">
                    <p className="profile__index">0{i + 1}</p>
                    <h3 className="profile__name">{founder.name}</h3>
                    <p className="profile__role">{founder.role}</p>
                    <p className="profile__focus">{founder.bio}</p>
                  </div>

                  <div className="profile__photo">
                    <img
                      src={founder.photo}
                      alt={founder.name}
                      width="800"
                      height="900"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>

                  <ul className="profile__chips">
                    {founder.traits.map((trait) => (
                      <li key={trait}>{trait}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- WHY VARKOD ---------- */}
      <section className="about-section about-section--tint">
        <div className="container">
          <header data-reveal>
            <p className="eyebrow">Why VARKOD</p>
            <h2 className="about-title">
              Smart Technology. Solid Execution.
            </h2>
          </header>

          <div className="strengths">
            {strengths.map((item, i) => (
              <article
                className="strength"
                key={item.title}
                data-reveal
                style={{ '--d': `${i * 120}ms` }}
              >
                <span className="strength__num">0{i + 1}</span>
                <h3 className="strength__title">{item.title}</h3>
                <p className="strength__text">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- CALL TO ACTION ---------- */}
      <section className="cta">
        <div className="container cta__inner" data-reveal>
          <p className="eyebrow">Work With Us</p>
          <h2 className="cta__title">
            Have an Idea?
            <br />
            Let&apos;s Turn It Into Reality.
          </h2>
          <p className="section__text">
            Tell us about your business challenge or technology idea. Let&apos;s
            discuss a practical solution and the next steps.
          </p>
          <div className="cta__actions">
            <Link to="/contact" className="btn btn--solid">
              Discuss Your Project <span className="btn__arrow">→</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
