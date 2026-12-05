import { useCallback, useEffect, useRef, useState } from 'react'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Projects from './components/Projects.jsx'
import Certifications from './components/Certifications.jsx'
import Game from './components/Game.jsx'
import Contact from './components/Contact.jsx'
import Dock from './components/Dock.jsx'
import { sectionLines } from './data/profile.js'
import { speak, stopSpeaking, speechSupported } from './lib/speech.js'

const SECTION_IDS = ['about', 'skills', 'work', 'certifications', 'arcade', 'contact']

export default function App() {
  const [soundOn, setSoundOn] = useState(() => {
    const stored = window.localStorage.getItem('zerox-sound')
    return stored === null ? true : stored === 'on'
  })
  const [dockOpen, setDockOpen] = useState(false)
  const [listenSignal, setListenSignal] = useState(0)
  const [active, setActive] = useState('hero')
  const [speaking, setSpeaking] = useState(false)
  const greeted = useRef(false)

  // Follow the reader down the page so Zerox always knows where they are.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
    )
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    window.localStorage.setItem('zerox-sound', soundOn ? 'on' : 'off')
    if (!soundOn) stopSpeaking()
  }, [soundOn])

  // Browsers block audio before a gesture, so the greeting waits for one.
  useEffect(() => {
    if (!speechSupported()) return
    const greet = () => {
      if (greeted.current) return
      greeted.current = true
      if (!soundOn) return
      setSpeaking(true)
      speak("I'm Zerox, Mohammed Hany's AI. Ask me anything about him.", {
        onEnd: () => setSpeaking(false),
      })
    }
    window.addEventListener('pointerdown', greet, { once: true })
    window.addEventListener('keydown', greet, { once: true })
    return () => {
      window.removeEventListener('pointerdown', greet)
      window.removeEventListener('keydown', greet)
    }
  }, [soundOn])

  const talk = useCallback(() => {
    stopSpeaking()
    setDockOpen(true)
    setListenSignal((n) => n + 1)
  }, [])

  const line = sectionLines[active] || sectionLines.hero

  return (
    <div className={`app ${speaking ? 'is-speaking' : ''}`}>
      <Nav soundOn={soundOn} onToggleSound={() => setSoundOn((v) => !v)} />

      <main>
        <Hero onTalk={talk} mood={dockOpen ? 'listening' : speaking ? 'talking' : 'idle'} />
        <About />
        <Skills />
        <Projects />
        <Certifications />
        <Game />
        <Contact />
      </main>

      <Dock
        open={dockOpen}
        onOpenChange={setDockOpen}
        sectionLine={line}
        soundOn={soundOn}
        onToggleSound={() => setSoundOn((v) => !v)}
        onSpeakState={setSpeaking}
        listenSignal={listenSignal}
      />
    </div>
  )
}
