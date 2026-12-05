import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, Mic, ArrowUpRight, CreditCard } from 'lucide-react'
import Zerox from './Zerox.jsx'
import { profile } from '../data/profile.js'

const INTRO = "I'm Zerox, Mohammed Hany's AI."

export default function Hero({ onTalk, mood }) {
  const [typed, setTyped] = useState('')

  useEffect(() => {
    let i = 0
    const id = setInterval(() => {
      i += 1
      setTyped(INTRO.slice(0, i))
      if (i >= INTRO.length) clearInterval(id)
    }, 42)
    return () => clearInterval(id)
  }, [])

  return (
    <section className="hero" id="top">
      <div className="hero__grid" />
      <div className="hero__glow" />

      <div className="hero__inner">
        <div className="hero__copy">
          <motion.p
            className="eyebrow"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="dot" /> Full-Stack Developer · Cairo, EG
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.08 }}
          >
            Mohammed <span>Hany</span>
          </motion.h1>

          <motion.p
            className="hero__role"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.16 }}
          >
            {profile.role} <i>/</i> Django · DRF · React
          </motion.p>

          <motion.p
            className="hero__tagline"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.24 }}
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            className="hero__cta"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.32 }}
          >
            <button className="btn btn--primary" onClick={onTalk}>
              <Mic size={16} strokeWidth={1.8} />
              Talk to Zerox
            </button>
            <a className="btn btn--ghost" href="#work">
              See the work
              <ArrowUpRight size={16} strokeWidth={1.8} />
            </a>
          </motion.div>

          <motion.a
            className="hero__card-link"
            href="#/card"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.44 }}
          >
            <CreditCard size={14} strokeWidth={1.6} />
            Business card
          </motion.a>
        </div>

        <motion.div
          className="hero__zerox"
          initial={{ opacity: 0, scale: 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <Zerox mood={mood} />
          <div className="bubble bubble--hero">
            <span className="bubble__tag">Zerox</span>
            <p>
              {typed}
              <span className="caret" />
            </p>
            <p className="bubble__sub">Ask me anything about him.</p>
          </div>
        </motion.div>
      </div>

      <a className="hero__scroll" href="#about" aria-label="Scroll to about">
        <ArrowDown size={15} strokeWidth={1.6} />
        <span>scroll</span>
      </a>
    </section>
  )
}
