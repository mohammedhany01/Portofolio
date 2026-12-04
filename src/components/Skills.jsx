import Reveal from './Reveal.jsx'
import { profile } from '../data/profile.js'
import { Database, Layout, Layers, Wrench } from 'lucide-react'

const icons = [Database, Layout, Layers, Wrench]

export default function Skills() {
  return (
    <section className="section skills" id="skills">
      <div className="wrap">
        <Reveal className="section__head">
          <p className="label">
            <span>02</span> Skills
          </p>
          <h2>
            The stack,
            <br />
            <em>layer by layer.</em>
          </h2>
        </Reveal>

        <div className="skills__grid">
          {profile.skillGroups.map((group, i) => {
            const Icon = icons[i] || Layers
            return (
              <Reveal key={group.title} className="skill-card" delay={i * 80}>
                <div className="skill-card__top">
                  <span className="skill-card__icon">
                    <Icon size={18} strokeWidth={1.5} />
                  </span>
                  <span className="skill-card__note">{group.note}</span>
                </div>
                <h3>{group.title}</h3>
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
