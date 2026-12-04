import { useCallback, useEffect, useRef, useState } from 'react'
import Reveal from './Reveal.jsx'
import { Play, RotateCcw, Trophy } from 'lucide-react'

const CELLS = 9
const ROUND_SECONDS = 30

export default function Game() {
  const [state, setState] = useState('idle') // idle | playing | over
  const [score, setScore] = useState(0)
  const [misses, setMisses] = useState(0)
  const [active, setActive] = useState(null)
  const [timeLeft, setTimeLeft] = useState(ROUND_SECONDS)
  const [best, setBest] = useState(0)
  const [flash, setFlash] = useState(null)

  const spawnTimer = useRef(null)
  const clock = useRef(null)
  const lifeTimer = useRef(null)
  const scoreRef = useRef(0)

  useEffect(() => {
    scoreRef.current = score
  }, [score])

  useEffect(() => {
    const stored = Number(window.localStorage.getItem('zerox-core-best') || 0)
    if (!Number.isNaN(stored)) setBest(stored)
  }, [])

  const clearTimers = useCallback(() => {
    clearInterval(spawnTimer.current)
    clearInterval(clock.current)
    clearTimeout(lifeTimer.current)
  }, [])

  const endRound = useCallback(
    (finalScore) => {
      clearTimers()
      setState('over')
      setActive(null)
      setBest((prev) => {
        const next = Math.max(prev, finalScore)
        window.localStorage.setItem('zerox-core-best', String(next))
        return next
      })
    },
    [clearTimers]
  )

  const spawn = useCallback(() => {
    setActive((prev) => {
      let next = Math.floor(Math.random() * CELLS)
      if (next === prev) next = (next + 1 + Math.floor(Math.random() * (CELLS - 1))) % CELLS
      return next
    })
  }, [])

  const start = useCallback(() => {
    clearTimers()
    setScore(0)
    scoreRef.current = 0
    setMisses(0)
    setTimeLeft(ROUND_SECONDS)
    setState('playing')
    setFlash(null)

    let remaining = ROUND_SECONDS
    clock.current = setInterval(() => {
      remaining -= 1
      setTimeLeft(Math.max(0, remaining))
      if (remaining <= 0) endRound(scoreRef.current)
    }, 1000)

    spawn()
    spawnTimer.current = setInterval(spawn, 1150)
  }, [clearTimers, endRound, spawn])

  const hit = (index) => {
    if (state !== 'playing' || index !== active) return
    setScore((s) => s + 1)
    setFlash({ index, kind: 'hit' })
    setTimeout(() => setFlash(null), 260)
    spawn()
  }

  const miss = () => {
    if (state !== 'playing') return
    setMisses((m) => m + 1)
  }

  useEffect(() => clearTimers, [clearTimers])

  return (
    <section className="section arcade" id="arcade">
      <div className="wrap">
        <Reveal className="section__head">
          <p className="label">
            <span>04</span> Arcade
          </p>
          <h2>
            Core reflex.
            <br />
            <em>Thirty seconds.</em>
          </h2>
        </Reveal>

        <div className="arcade__panel">
          <Reveal className="arcade__side">
            <p className="arcade__copy">
              One node lights up at a time. Tap it before it moves. Thirty seconds, and the
              grid gets no mercy from me.
            </p>
            <ul className="arcade__rules">
              <li>
                <span>01</span> Tap the lit node
              </li>
              <li>
                <span>02</span> A miss costs you a strike
              </li>
              <li>
                <span>03</span> Score is saved in this browser
              </li>
            </ul>
            <div className="arcade__best">
              <Trophy size={15} strokeWidth={1.6} />
              Best <strong>{best}</strong>
            </div>
          </Reveal>

          <Reveal className="arcade__stage" delay={100}>
            <div className="hud">
              <div className="hud__item">
                <span>Score</span>
                <strong>{String(score).padStart(2, '0')}</strong>
              </div>
              <div className="hud__item">
                <span>Time</span>
                <strong>{String(timeLeft).padStart(2, '0')}</strong>
              </div>
              <div className="hud__item">
                <span>Misses</span>
                <strong>{String(misses).padStart(2, '0')}</strong>
              </div>
            </div>

            <div
              className={`grid ${state === 'playing' ? 'is-live' : ''}`}
              onPointerDown={miss}
            >
              {Array.from({ length: CELLS }).map((_, i) => (
                <button
                  key={i}
                  className={`cell ${active === i && state === 'playing' ? 'is-lit' : ''} ${
                    flash && flash.index === i ? 'is-hit' : ''
                  }`}
                  onPointerDown={(e) => {
                    e.stopPropagation()
                    hit(i)
                  }}
                  aria-label={`Node ${i + 1}`}
                  tabIndex={-1}
                />
              ))}

              {state !== 'playing' && (
                <div className="grid__overlay">
                  {state === 'idle' && (
                    <>
                      <p>Ready when you are.</p>
                      <button className="btn btn--primary" onClick={start}>
                        <Play size={15} strokeWidth={1.8} />
                        Start
                      </button>
                    </>
                  )}
                  {state === 'over' && (
                    <>
                      <p className="grid__score">{score}</p>
                      <p className="grid__label">
                        {score >= best && score > 0 ? 'New personal best' : 'Round over'}
                      </p>
                      <button className="btn btn--primary" onClick={start}>
                        <RotateCcw size={15} strokeWidth={1.8} />
                        Again
                      </button>
                    </>
                  )}
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
