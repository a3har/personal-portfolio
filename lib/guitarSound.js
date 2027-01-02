// Open chords, low string to high, as MIDI note numbers.
const CHORDS = [
  { name: "G", notes: [43, 47, 50, 55, 59, 67] },
  { name: "D", notes: [50, 57, 62, 66] },
  { name: "Em", notes: [40, 47, 52, 55, 59, 64] },
  { name: "C", notes: [48, 52, 55, 60, 64] },
]
const SECONDS = 2.4

let context
let output
let next = 0
const strings = new Map()

// A plucked string (Karplus-Strong): a burst of noise going round a loop that
// softens it a little each time.
function pluck(note) {
  if (strings.has(note)) return strings.get(note)
  const rate = context.sampleRate
  const frequency = 440 * 2 ** ((note - 69) / 12)
  // The averaging below adds half a sample to the loop.
  const exact = rate / frequency - 0.5
  const period = Math.floor(exact)
  const drift = exact - period
  const buffer = context.createBuffer(1, rate * SECONDS, rate)
  const data = buffer.getChannelData(0)
  let last = 0
  for (let i = 0; i < period; i++) {
    last = 0.5 * last + 0.5 * (Math.random() * 2 - 1)
    data[i] = last
  }
  for (let i = period; i < data.length; i++) {
    const a = data[i - period]
    const b = data[i - period - 1] || 0
    const c = data[i - period - 2] || 0
    const here = a + (b - a) * drift
    const before = b + (c - b) * drift
    data[i] = 0.4985 * (here + before)
  }
  // Fade the tail so it doesn't stop with a click.
  const fade = rate * 0.3
  for (let i = 0; i < fade; i++) data[data.length - 1 - i] *= i / fade
  strings.set(note, buffer)
  return buffer
}

// Plays the next chord in the progression and returns its name. Call it from a
// tap or key press: browsers don't allow sound before one.
export function strum() {
  const chord = CHORDS[next]
  next = (next + 1) % CHORDS.length

  const AudioContext = window.AudioContext || window.webkitAudioContext
  if (!AudioContext) return chord.name
  if (!context) {
    context = new AudioContext()
    output = context.createDynamicsCompressor()
    output.connect(context.destination)
  }
  context.resume()

  const now = context.currentTime + 0.02
  chord.notes.forEach((note, i) => {
    const source = context.createBufferSource()
    const volume = context.createGain()
    source.buffer = pluck(note)
    volume.gain.value = 0.35
    source.connect(volume).connect(output)
    source.start(now + i * 0.022)
  })
  return chord.name
}
