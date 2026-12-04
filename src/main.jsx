import { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import Card from './pages/Card.jsx'
import './styles/base.css'
import './styles/site.css'
import './styles/card.css'
import { primeVoices } from './lib/speech.js'

primeVoices()

function currentRoute() {
  const path = window.location.pathname
  const hash = window.location.hash.replace(/^#/, '')
  return /\/card\/?$/i.test(path) || hash === '/card' ? 'card' : 'site'
}

function Root() {
  const [route, setRoute] = useState(currentRoute)

  useEffect(() => {
    const sync = () => {
      setRoute(currentRoute())
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', sync)
    window.addEventListener('popstate', sync)
    return () => {
      window.removeEventListener('hashchange', sync)
      window.removeEventListener('popstate', sync)
    }
  }, [])

  return route === 'card' ? <Card /> : <App />
}

createRoot(document.getElementById('root')).render(<Root />)
