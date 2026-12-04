// Speech synthesis + recognition helpers. Everything degrades quietly when a
// browser does not support it, so the site keeps working as text only.

let voices = []
let primed = false

export function primeVoices() {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return
  const load = () => { voices = window.speechSynthesis.getVoices() || [] }
  load()
  if (!primed) {
    primed = true
    window.speechSynthesis.addEventListener('voiceschanged', load)
  }
}

function pickVoice() {
  if (!voices.length && 'speechSynthesis' in window) {
    voices = window.speechSynthesis.getVoices() || []
  }
  const english = voices.filter((v) => /^en[-_]/i.test(v.lang))
  const preferred = english.find((v) =>
    /google (uk|us) english|daniel|alex|fred|arthur|male/i.test(v.name)
  )
  return preferred || english[0] || voices[0] || null
}

export const speechSupported = () =>
  typeof window !== 'undefined' && 'speechSynthesis' in window

export function stopSpeaking() {
  if (speechSupported()) window.speechSynthesis.cancel()
}

export function speak(text, { onStart, onEnd, rate = 1, pitch = 0.92 } = {}) {
  if (!speechSupported() || !text) {
    onEnd && onEnd()
    return false
  }
  const synth = window.speechSynthesis
  synth.cancel()
  const utter = new SpeechSynthesisUtterance(text)
  const voice = pickVoice()
  if (voice) utter.voice = voice
  utter.rate = rate
  utter.pitch = pitch
  utter.volume = 1
  utter.onstart = () => onStart && onStart()
  utter.onend = () => onEnd && onEnd()
  utter.onerror = () => onEnd && onEnd()
  synth.speak(utter)
  return true
}

export function recognitionSupported() {
  return typeof window !== 'undefined' &&
    !!(window.SpeechRecognition || window.webkitSpeechRecognition)
}

export function createRecognition() {
  const Ctor = window.SpeechRecognition || window.webkitSpeechRecognition
  if (!Ctor) return null
  const rec = new Ctor()
  rec.lang = 'en-US'
  rec.interimResults = true
  rec.continuous = false
  rec.maxAlternatives = 1
  return rec
}
