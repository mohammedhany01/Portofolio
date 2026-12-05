import { useEffect, useState } from 'react'
import { Volume2, VolumeX, Menu, X, CreditCard } from 'lucide-react'

const links = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#work', label: 'Work' },
  { href: '#certifications', label: 'Certs' },
  { href: '#arcade', label: 'Arcade' },
  { href: '#contact', label: 'Contact' },
]

export default function Nav({ soundOn, onToggleSound }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`nav ${scrolled ? 'nav--solid' : ''}`}>
      <a className="nav__brand" href="#top" onClick={() => setOpen(false)}>
        <span className="nav__mark">MH</span>
        <span className="nav__word">
          Mohammed Hany
          <em>Zerox interface</em>
        </span>
      </a>

      <nav className={`nav__links ${open ? 'is-open' : ''}`}>
        {links.map((l) => (
          <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
            {l.label}
          </a>
        ))}
        <a className="nav__card" href="#/card" onClick={() => setOpen(false)}>
          <CreditCard size={14} strokeWidth={1.6} />
          Card
        </a>
      </nav>

      <div className="nav__actions">
        <button
          className="icon-btn"
          onClick={onToggleSound}
          aria-label={soundOn ? 'Turn voice off' : 'Turn voice on'}
          title={soundOn ? 'Voice on' : 'Voice off'}
        >
          {soundOn ? <Volume2 size={17} strokeWidth={1.6} /> : <VolumeX size={17} strokeWidth={1.6} />}
        </button>
        <button
          className="icon-btn nav__burger"
          onClick={() => setOpen((v) => !v)}
          aria-label="Menu"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>
    </header>
  )
}
