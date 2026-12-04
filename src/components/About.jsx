import Reveal from './Reveal.jsx'
import { profile } from '../data/profile.js'

export default function About() {
  return (
    <section className="section about" id="about">
      <div className="wrap">
        <Reveal className="section__head">
          <p className="label">
            <span>01</span> About
          </p>
          <h2>
            Built end to end.
            <br />
            <em>Not just the surface.</em>
          </h2>
        </Reveal>

        <div className="about__body">
          <div className="about__text">
            {profile.bio.map((p, i) => (
              <Reveal key={i} delay={80 * i}>
                <p>{p}</p>
              </Reveal>
            ))}
          </div>

          <Reveal className="about__aside" delay={120}>
            <div className="aside-card">
              <p className="aside-card__label">Currently</p>
              <p className="aside-card__value">Building and shipping full-stack products</p>
              <div className="aside-card__row">
                <span>Based in</span>
                <strong>{profile.location}</strong>
              </div>
              <div className="aside-card__row">
                <span>Timezone</span>
                <strong>GMT+2</strong>
              </div>
              <div className="aside-card__row">
                <span>Focus</span>
                <strong>Django · DRF · React</strong>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="stats">
          {profile.stats.map((s, i) => (
            <Reveal key={s.label} className="stat" delay={i * 70}>
              <span className="stat__value">{s.value}</span>
              <span className="stat__label">{s.label}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
