import Reveal from './Reveal.jsx'
import { certificates } from '../data/certificates.js'
import { ArrowUpRight, Award } from 'lucide-react'

export default function Certifications() {
  return (
    <section className="section certs" id="certifications">
      <div className="wrap">
        <Reveal className="section__head section__head--row">
          <div>
            <p className="label">
              <span>04</span> Certifications
            </p>
            <h2>
              Eight courses,
              <br />
              <em>finished and on paper.</em>
            </h2>
          </div>
          <p className="certs__note">
            Course completion certificates from Huawei ICT Academy, Cisco Networking Academy, Google Cloud Skills
            Boost and Anthropic Claude Academy. They certify the courses, not a vendor exam. Open any card to read
            the certificate.
          </p>
        </Reveal>

        <div className="certs__grid">
          {certificates.map((c, i) => (
            <Reveal key={c.id} className="cert" delay={(i % 3) * 80}>
              <a
                className="cert__link"
                href={c.image}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={`${c.title}, ${c.issuer}${c.ref ? `, certificate ${c.ref}` : ''}`}
              >
                <div className="cert__media">
                  <img src={c.image} alt={`${c.title} certificate from ${c.issuer}`} loading="lazy" />
                  <span className="cert__open">
                    <ArrowUpRight size={15} strokeWidth={1.8} />
                  </span>
                </div>

                <div className="cert__body">
                  <p className="cert__issuer">
                    <Award size={13} strokeWidth={1.6} />
                    {c.issuer}
                  </p>
                  <h3>{c.title}</h3>
                  <div className="cert__meta">
                    <span>{c.shown}</span>
                    {c.ref && <span className="cert__ref">{c.ref}</span>}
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
