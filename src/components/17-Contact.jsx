import Reveal from './Reveal.jsx'
import { profile } from '../data/profile.js'
import { Github, Linkedin, MessageCircle, CreditCard, ArrowUpRight } from 'lucide-react'

const channels = [
  { label: 'GitHub', value: 'mohammedhany01', href: profile.links.github, Icon: Github },
  { label: 'LinkedIn', value: 'mohammed-hany', href: profile.links.linkedin, Icon: Linkedin },
  { label: 'WhatsApp', value: 'Message directly', href: profile.links.whatsapp, Icon: MessageCircle },
  { label: 'Business card', value: 'Save the contact', href: '#/card', Icon: CreditCard },
]

export default function Contact() {
  return (
    <section className="section contact" id="contact">
      <div className="wrap">
        <Reveal className="section__head">
          <p className="label">
            <span>06</span> Contact
          </p>
          <h2>
            Let's build
            <br />
            <em>something whole.</em>
          </h2>
        </Reveal>

        <div className="contact__grid">
          {channels.map(({ label, value, href, Icon }, i) => (
            <Reveal key={label} delay={i * 70}>
              <a
                className="channel"
                href={href}
                {...(href.startsWith('http') ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
              >
                <span className="channel__icon">
                  <Icon size={18} strokeWidth={1.5} />
                </span>
                <span className="channel__text">
                  <strong>{label}</strong>
                  <em>{value}</em>
                </span>
                <ArrowUpRight size={16} strokeWidth={1.6} className="channel__arrow" />
              </a>
            </Reveal>
          ))}
        </div>
      </div>

      <footer className="footer">
        <div className="wrap footer__inner">
          <span>Designed and built by Mohammed Hany</span>
          <span className="footer__sep">/</span>
          <span>Zerox AI interface, 2026</span>
        </div>
      </footer>
    </section>
  )
}
