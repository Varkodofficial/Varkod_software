import { CONTACT_EMAIL, founders } from '../config.js'

export default function Founders() {
  return (
    <section className="about-section about-founders" id="team">
      <div className="container">
        <header className="about-founders__head" data-reveal>
          <p className="eyebrow">Our founders</p>
          <h2 className="about-title">One Bond. One Vision.</h2>
          <p className="about-founders__lead">
            Four founders, one standard. Every project is led by people who stay accountable after launch.
          </p>
        </header>

        <div className="founders-grid">
          {founders.map((founder, i) => (
            <article
              className="founder-card"
              key={founder.photo}
              data-reveal
              style={{ '--d': `${i * 100}ms` }}
            >
              <div className="founder-card__media">
                <span className="founder-card__num">0{i + 1}</span>
                <img
                  src={founder.photo}
                  alt={founder.name}
                  className="founder-card__img"
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <div className="founder-card__body">
                <h3 className="founder-card__name">{founder.name}</h3>
                <p className="founder-card__role">{founder.role}</p>
                <p className="founder-card__desc">{founder.bio}</p>

                <a
                  href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
                    `Message for ${founder.name}`,
                  )}`}
                  className="founder-card__cta"
                  aria-label={`Email ${founder.name}`}
                >
                  Contact via Email <span aria-hidden="true">→</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
