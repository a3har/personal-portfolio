import { useEffect, useRef, useState } from "react"
import styles from "@/styles/Playground.module.css"

// Thin E at the top, thick E at the bottom, the way guitar tabs are written
const OPEN_NOTES = [64, 59, 55, 50, 45, 40]
const X = null // string not played
const CHORDS = {
  G: [3, 0, 0, 0, 2, 3],
  D: [2, 3, 2, 0, X, X],
  Em: [0, 0, 0, 2, 2, 0],
  C: [0, 1, 0, 2, 3, X],
  Am: [0, 1, 2, 2, 0, X],
}
const SONG = ["G", "D", "Em", "C", "G", "D", "C", "G"]
const BEAT = 850

const HEIGHT = 320
const stringY = (index) => 85 + index * 30
const FRET_WIRES = [24, 120, 210, 295]
const fingerX = (fret) => (FRET_WIRES[fret - 1] + FRET_WIRES[fret]) / 2
const BRIDGE = 572

const stringPath = (index, bend = 0) =>
  `M0 ${stringY(index)} Q ${BRIDGE / 2} ${
    stringY(index) + bend * 2
  } ${BRIDGE} ${stringY(index)}`

// Karplus-Strong: a burst of noise, averaged over and over, sounds like a
// plucked string
function pluckBuffer(context, midi) {
  const rate = context.sampleRate
  const period = Math.round(rate / (440 * 2 ** ((midi - 69) / 12)))
  const buffer = context.createBuffer(1, rate * 2.5, rate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < data.length; i++) {
    data[i] =
      i < period
        ? Math.random() * 2 - 1
        : 0.4985 * (data[i - period] + data[Math.max(0, i - period - 1)])
  }
  // Fade the end so it doesn't click
  const fade = rate / 4
  for (let i = 0; i < fade; i++) data[data.length - 1 - i] *= i / fade
  return buffer
}

export default function GuitarToy() {
  const [chord, setChord] = useState("G")
  const [isPlaying, setIsPlaying] = useState(false)
  const audio = useRef(null)
  const paths = useRef([])
  const bends = useRef(OPEN_NOTES.map(() => 0))
  const frame = useRef(null)
  const timers = useRef([])
  const lastY = useRef(null)

  const clearTimers = () => {
    timers.current.forEach(clearTimeout)
    timers.current = []
  }

  useEffect(
    () => () => {
      clearTimers()
      cancelAnimationFrame(frame.current)
      audio.current?.context.close()
    },
    []
  )

  const getAudio = () => {
    if (!audio.current) {
      const Context = window.AudioContext || window.webkitAudioContext
      if (!Context) return null
      const context = new Context()
      const output = context.createGain()
      output.gain.value = 0.35
      output.connect(context.destination)
      audio.current = { context, output, buffers: {}, ringing: [] }
    }
    // Browsers keep sound paused until the first tap
    audio.current.context.resume()
    return audio.current
  }

  const vibrate = () => {
    cancelAnimationFrame(frame.current)
    const tick = (now) => {
      bends.current = bends.current.map((bend, index) => {
        const next = bend * 0.965 < 0.25 ? 0 : bend * 0.965
        paths.current[index]?.setAttribute(
          "d",
          stringPath(index, next * Math.sin(now / (7 + index * 1.5)))
        )
        return next
      })
      if (bends.current.some(Boolean)) {
        frame.current = requestAnimationFrame(tick)
      }
    }
    frame.current = requestAnimationFrame(tick)
  }

  const pluck = (index, name, delay = 0) => {
    const fret = CHORDS[name][index]
    if (fret === X) return
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      bends.current[index] = 9
      vibrate()
    }
    const player = getAudio()
    if (!player) return
    const { context, output, buffers, ringing } = player
    const note = OPEN_NOTES[index] + fret
    buffers[note] = buffers[note] || pluckBuffer(context, note)
    const at = context.currentTime + delay
    // A string can only ring one note at a time
    ringing[index]?.stop(at)
    const source = context.createBufferSource()
    source.buffer = buffers[note]
    source.connect(output)
    source.start(at)
    ringing[index] = source
  }

  const strum = (name) =>
    [5, 4, 3, 2, 1, 0].forEach((index, order) =>
      pluck(index, name, order * 0.03)
    )

  const stopSong = () => {
    clearTimers()
    setIsPlaying(false)
  }

  const choose = (name) => {
    stopSong()
    setChord(name)
    strum(name)
  }

  const playSong = () => {
    if (isPlaying) return stopSong()
    setIsPlaying(true)
    SONG.forEach((name, bar) => {
      const play = () => {
        setChord(name)
        strum(name)
      }
      if (bar === 0) play()
      else timers.current.push(setTimeout(play, bar * BEAT * 2))
      timers.current.push(setTimeout(() => strum(name), bar * BEAT * 2 + BEAT))
    })
    timers.current.push(setTimeout(stopSong, SONG.length * BEAT * 2))
  }

  const toY = (event) => {
    const box = event.currentTarget.getBoundingClientRect()
    return ((event.clientY - box.top) / box.height) * HEIGHT
  }

  const onPointerDown = (event) => {
    stopSong()
    event.currentTarget.setPointerCapture(event.pointerId)
    const y = toY(event)
    lastY.current = y
    const touched = OPEN_NOTES.findIndex((_, i) => Math.abs(stringY(i) - y) < 9)
    if (touched >= 0) pluck(touched, chord)
  }

  const onPointerMove = (event) => {
    if (lastY.current === null) return
    const y = toY(event)
    const [from, to] = [lastY.current, y].sort((a, b) => a - b)
    OPEN_NOTES.forEach((_, index) => {
      if (stringY(index) > from && stringY(index) <= to) pluck(index, chord)
    })
    lastY.current = y
  }

  const onPointerEnd = () => {
    lastY.current = null
  }

  return (
    <>
      <div className={styles.guitar}>
        <svg
          viewBox={`0 0 640 ${HEIGHT}`}
          role="img"
          aria-label={`Guitar strings with the ${chord} chord held down`}
          stroke="#000"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path
            d="M335 -20 C318 20 322 62 318 78 L318 242 C322 258 318 300 335 340 H660 V-20 Z"
            fill="#FDE68A"
          />
          <circle cx="455" cy="160" r="98" fill="#fff" />
          <circle cx="455" cy="160" r="86" fill="#000" />
          <path d="M-5 62H372V258H-5Z" fill="#fff" />
          {FRET_WIRES.map((x, i) => (
            <path key={x} d={`M${x} 62V258`} strokeWidth={i === 0 ? 9 : 3} />
          ))}
          <rect x="560" y="58" width="30" height="204" rx="8" fill="#000" />
          {OPEN_NOTES.map((_, index) => {
            const isMuted = CHORDS[chord][index] === X
            return (
              <g key={index} fill="none" opacity={isMuted ? 0.3 : 1}>
                <path
                  ref={(node) => (paths.current[index] = node)}
                  d={stringPath(index)}
                  stroke="#6B7280"
                  strokeWidth={2 + index * 0.6}
                />
              </g>
            )
          })}
          {CHORDS[chord].map((fret, index) =>
            fret ? (
              <circle
                key={index}
                cx={fingerX(fret)}
                cy={stringY(index)}
                r="13"
                fill="#FB7185"
              />
            ) : null
          )}
        </svg>
        <div
          className={styles.strumZone}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerEnd}
          onPointerCancel={onPointerEnd}
        />
      </div>
      <div className={styles.questions}>
        {Object.keys(CHORDS).map((name) => (
          <button
            key={name}
            type="button"
            className={name === chord ? styles.buttonOn : styles.button}
            aria-pressed={name === chord}
            onClick={() => choose(name)}
          >
            {name}
          </button>
        ))}
        <button type="button" className={styles.primary} onClick={playSong}>
          {isPlaying ? "Stop" : "Play a few bars"}
        </button>
      </div>
      <p className={styles.caption}>
        Strum over the sound hole. Turn your sound on.
      </p>
    </>
  )
}
