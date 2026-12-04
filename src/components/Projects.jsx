import Reveal from './Reveal.jsx'
import { projects } from '../data/projects.js'
import { ArrowUpRight, Github } from 'lucide-react'
import { profile } from '../data/profile.js'

export default function Projects() {
  return (
    <section className="section work" id="work">
      <div className="wrap">
        <Reveal className="section__head section__head--row">
          <div>
            <p className="label">
              <span>03</span> Work
            </p>
            <h2>
              Seven builds,
              <br />
              <em>every one public.</em>
            </h2>
          </div>
          <a className="link-quiet" href={profile.links.repos} target="_blank" rel="noreferrer noopener">
            <Github size={15} strokeWidth={1.6} />
            All repositories
          </a>
        </Reveal>

        <div className="projects">
          {projects.map((p, i) => (
            <Reveal key={p.id} className="project" delay={(i % 2) * 90}>
              <a
                className="project__link"
                href={p.repo}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={`${p.title} on GitHub`}
              >
                <div className="project__media">
                  <img src={p.preview} alt="" loading="lazy" />
                  <span className="project__index">{p.index}</span>
                  <span className="project__open">
                    <ArrowUpRight size={16} strokeWidth={1.8} />
                  </span>
                </div>

                <div className="project__body">
                  <div className="project__titles">
                    <h3>{p.title}</h3>
                    <span>{p.subtitle}</span>
                  </div>
                  <p className="project__desc">{p.description}</p>
                  <div className="project__foot">
                    <ul className="tags">
                      {p.stack.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                    <span className="project__repo">{p.repoName}</span>
                  </div>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
