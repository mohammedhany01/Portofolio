import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Mic, MicOff, Send, X, Volume2, VolumeX, Loader2 } from 'lucide-react'
import Zerox from './Zerox.jsx'
import { answerFor, suggestions } from '../lib/brain.js'
import { createRecognition, recognitionSupported, speak, stopSpeaking } from '../lib/speech.js'

export default function Dock({ open, onOpenChange, sectionLine, soundOn, onToggleSound, onSpeakState, listenSignal = 0 }) {
  const [listening, setListening] = useState(false)
  const [thinking, setThinking] = useState(false)
  const [heard, setHeard] = useState('')
  const [answer, setAnswer] = useState('')
  const [mood, setMood] = useState('idle')
  const [error, setError] = useState('')
  const [typed, setTyped] = useState('')
  const recognition = useRef(null)
  const inputRef = useRef(null)

  const moodFor = listening ? 'listening' : thinking ? 'thinking' : mood

  function stopListening() {
    if (recognition.current) {
      try {
        recognition.current.stop()
      } catch {
        /* already stopped */
      }
    }
  }

  useEffect(() => {
    if (!open) {
      stopListening()
      setListening(false)
    }
  }, [open])

  useEffect(() => () => stopListening(), [])

  useEffect(() => {
    if (open && listenSignal > 0) startListening()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [listenSignal, open])

  function respond(question) {
    const reply = answerFor(question)
    setThinking(true)
    setAnswer('')
    setTimeout(() => {
      setAnswer(reply)
      setThinking(false)
      if (soundOn) {
        setMood('talking')
        onSpeakState && onSpeakState(true)
        speak(reply, {
          onEnd: () => {
            setMood('idle')
            onSpeakState && onSpeakState(false)
          },
        })
      }
    }, 420)
  }

  function startListening() {
    setError('')
    if (!recognitionSupported()) {
      setError('Voice input is not available in this browser. Type your question instead.')
      if (inputRef.current) inputRef.current.focus()
      return
    }
    stopSpeaking()
    const rec = createRecognition()
    recognition.current = rec
    let finalText = ''

    rec.onstart = () => {
      setListening(true)
      setHeard('')
      setAnswer('')
    }
    rec.onresult = (event) => {
      let interim = ''
      for (let i = event.resultIndex; i < event.results.length; i += 1) {
        const chunk = event.results[i][0].transcript
        if (event.results[i].isFinal) finalText += chunk
        else interim += chunk
      }
      setHeard((finalText + ' ' + interim).trim())
    }
    rec.onerror = (event) => {
      setListening(false)
      if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
        setError('The microphone is blocked. Allow it in the browser, or type instead.')
      } else if (event.error === 'no-speech') {
        setError('I did not catch that. Try again, or type it.')
      } else if (event.error !== 'aborted') {
        setError('Voice input stopped. Type your question instead.')
      }
    }
    rec.onend = () => {
      setListening(false)
      const question = finalText.trim()
      if (question) respond(question)
    }

    try {
      rec.start()
    } catch {
      setError('Could not start the microphone. Type your question instead.')
    }
  }

  function handleSubmit(e) {
    e.preventDefault()
    const value = typed.trim()
    if (!value) return
    setTyped('')
    setHeard(value)
    respond(value)
  }

  return (
    <>
      <AnimatePresence>
        {!open && (
          <motion.button
            className="dock-fab"
            onClick={() => onOpenChange(true)}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            aria-label="Open Zerox"
          >
            <span className="dock-fab__face">Z</span>
            <span className="dock-fab__pulse" />
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.aside
            className="dock"
            initial={{ opacity: 0, y: 28, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 240, damping: 26 }}
          >
            <header className="dock__head">
              <div className="dock__id">
                <span className={`dock__dot ${listening ? 'is-live' : ''}`} />
                <div>
                  <strong>Zerox</strong>
                  <em>{listening ? 'Listening' : thinking ? 'Thinking' : 'AI of Mohammed Hany'}</em>
                </div>
              </div>
              <div className="dock__tools">
                <button className="icon-btn" onClick={onToggleSound} aria-label="Toggle voice">
                  {soundOn ? <Volume2 size={15} /> : <VolumeX size={15} />}
                </button>
                <button className="icon-btn" onClick={() => onOpenChange(false)} aria-label="Close">
                  <X size={16} />
                </button>
              </div>
            </header>

            <div className="dock__stage">
              <Zerox mood={moodFor} follow={false} className="zerox--dock" />
            </div>

            <div className="dock__say">
              {!answer && !thinking && !heard && <p className="dock__line">{sectionLine}</p>}
              {heard && <p className="dock__heard">&ldquo;{heard}&rdquo;</p>}
              {thinking && (
                <p className="dock__thinking">
                  <Loader2 size={14} className="spin" /> reading the files
                </p>
              )}
              {answer && <p className="dock__answer">{answer}</p>}
              {error && <p className="dock__error">{error}</p>}
            </div>

            {!answer && !thinking && (
              <div className="dock__suggestions">
                {suggestions.slice(0, 3).map((s) => (
                  <button
                    key={s}
                    onClick={() => {
                      setHeard(s)
                      respond(s)
                    }}
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}

            <form className="dock__input" onSubmit={handleSubmit}>
              <input
                ref={inputRef}
                value={typed}
                onChange={(e) => setTyped(e.target.value)}
                placeholder={listening ? 'Listening...' : 'Ask about his stack, work, contact'}
                aria-label="Ask Zerox"
              />
              <button type="submit" className="icon-btn" aria-label="Send">
                <Send size={15} />
              </button>
            </form>

            <button
              className={`mic ${listening ? 'is-live' : ''}`}
              onClick={listening ? stopListening : startListening}
            >
              {listening ? <MicOff size={16} strokeWidth={1.8} /> : <Mic size={16} strokeWidth={1.8} />}
              {listening ? 'Stop' : 'Talk to Zerox'}
              {listening && (
                <span className="mic__wave">
                  <i /><i /><i /><i />
                </span>
              )}
            </button>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  )
}
