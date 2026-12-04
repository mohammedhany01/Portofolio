import { useEffect, useState } from 'react'
import {
  Github,
  Linkedin,
  MessageCircle,
  ArrowLeft,
  Download,
  Link2,
  Check,
  MapPin,
  Globe,
} from 'lucide-react'
import { profile } from '../data/profile.js'

const vcard = [
  'BEGIN:VCARD',
  'VERSION:3.0',
  'N:Hany;Mohammed;;;',
  'FN:Mohammed Hany',
  'TITLE:Full-Stack Developer',
  'TEL;TYPE=CELL:+201006217906',
  'URL:https://github.com/mohammedhany01',
  'X-SOCIALPROFILE;TYPE=linkedin:https://www.linkedin.com/in/mohammed-hany-3b985531b/',
  'NOTE:Django, Django REST Framework and React. From the database to the interface.',
  'END:VCARD',
].join('\r\n')

export default function Card() {
  const [hasPhoto, setHasPhoto] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    document.title = 'Mohammed Hany - Card'
    const probe = new Image()
    probe.onload = () => setHasPhoto(true)
    probe.src = './headshot.png'
  }, [])

  function saveContact() {
    const blob = new Blob([vcard], { type: 'text/vcard;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'mohammed-hany.vcf'
    document.body.appendChild(a)
    a.click()
    a.remove()
    setTimeout(() => URL.revokeObjectURL(url), 1500)
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="cardpage">
      <div className="cardpage__bg" />
      <a className="cardpage__back" href="./">
        <ArrowLeft size={15} strokeWidth={1.6} />
        Back to portfolio
      </a>

      <div className="card">
        <div className="card__glow" />

        <div className="card__head">
          <div className="card__avatar">
            {hasPhoto ? (
              <img src="./headshot.png" alt="Mohammed Hany" />
            ) : (
              <span className="card__monogram">MH</span>
            )}
            <span className="card__status" />
          </div>

          <h1>Mohammed Hany</h1>
          <p className="card__role">{profile.role}</p>
          <p className="card__meta">
            <MapPin size={13} strokeWidth={1.6} /> {profile.location}
            <span className="card__dot" />
            <Globe size={13} strokeWidth={1.6} /> Zerox interface
          </p>
        </div>

        <div className="card__divider">
          <span />
        </div>

        <nav className="card__links">
          <a href={profile.links.github} target="_blank" rel="noreferrer noopener">
            <Github size={17} strokeWidth={1.6} />
            <span>
              GitHub<em>mohammedhany01</em>
            </span>
          </a>
          <a href={profile.links.linkedin} target="_blank" rel="noreferrer noopener">
            <Linkedin size={17} strokeWidth={1.6} />
            <span>
              LinkedIn<em>mohammed-hany</em>
            </span>
          </a>
          <a href={profile.links.whatsapp} target="_blank" rel="noreferrer noopener">
            <MessageCircle size={17} strokeWidth={1.6} />
            <span>
              WhatsApp<em>Direct message</em>
            </span>
          </a>
        </nav>

        <div className="card__actions">
          <button className="btn btn--primary card__save" onClick={saveContact}>
            <Download size={15} strokeWidth={1.8} />
            Save contact
          </button>
          <button className="btn btn--ghost card__copy" onClick={copyLink}>
            {copied ? <Check size={15} strokeWidth={2} /> : <Link2 size={15} strokeWidth={1.8} />}
            {copied ? 'Copied' : 'Copy link'}
          </button>
        </div>

        <p className="card__foot">Zerox AI interface · 2026</p>
      </div>
    </div>
  )
}
