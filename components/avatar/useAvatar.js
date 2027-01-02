import { useCallback, useEffect, useRef, useState } from "react"

import { strum } from "@/lib/guitarSound"
import { getKozhikodeTime } from "@/lib/kozhikode"

// How long the eyes stay open after the cursor stops moving.
const LOOK_FOR_MS = 2500
// How long nobody has to move before he nods off. He's quicker at night.
const SLEEP_AFTER_MS = 30000
const NIGHT_SLEEP_AFTER_MS = 10000
const WAVE_FOR_MS = 2800
const HOLD_GUITAR_FOR_MS = 12000
const GLASSES_OFF_FOR_MS = 3500
// A pause this long and the pokes start again from the first.
const FORGET_POKES_AFTER_MS = 6000
// Where the face sits in the drawing, as a fraction of its width and height.
const FACE = { x: 0.46, y: 0.13 }

const prefersStill = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches

// Plays a one-off movement on a part of the drawing.
const move = (ref, duration, ...transforms) => {
  if (prefersStill()) return
  ref.current?.animate(
    transforms.map((transform) => ({ transform })),
    { duration, easing: "ease-in-out" }
  )
}

// Sets a flag and clears it again after a while.
function useTemporary(ms) {
  const [isOn, setIsOn] = useState(false)
  const timer = useRef()
  const start = useCallback(() => {
    setIsOn(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setIsOn(false), ms)
  }, [ms])
  useEffect(() => () => clearTimeout(timer.current), [])
  return [isOn, start]
}

// The clock at home. Null until the page has loaded, so the server and the
// browser draw the same thing first.
function useKozhikodeTime() {
  const [time, setTime] = useState(null)
  useEffect(() => {
    const update = () => setTime(getKozhikodeTime())
    update()
    const interval = setInterval(update, 15000)
    return () => clearInterval(interval)
  }, [])
  return time
}

export function useAvatar({ isPlaying }) {
  const svgRef = useRef(null)
  const bodyRef = useRef(null)
  const headRef = useRef(null)
  const blinkRef = useRef(null)
  const leftBrowRef = useRef(null)
  const rightBrowRef = useRef(null)
  const strumRef = useRef(null)

  const time = useKozhikodeTime()
  const isNight = time?.part === "night"

  const [isLooking, look] = useTemporary(LOOK_FOR_MS)
  const [isWaving, wave] = useTemporary(WAVE_FOR_MS)
  const [isHolding, hold] = useTemporary(HOLD_GUITAR_FOR_MS)
  const [glassesOff, dropGlasses] = useTemporary(GLASSES_OFF_FOR_MS)
  const [isPeeking, peek] = useTemporary(LOOK_FOR_MS)
  const [isDozing, setIsDozing] = useState(false)
  const [chord, setChord] = useState(null)
  const pokes = useRef({ count: 0, at: 0 })

  // Music keeps him up.
  const isAsleep = isDozing && !isPlaying && !isHolding

  const wakeUp = useCallback(() => {
    setIsDozing(false)
    const jump = "translateY(-46px) rotate(-5deg)"
    move(headRef, 500, "none", jump, "translateY(8px)", "none")
    const up = "translateY(-34px)"
    move(leftBrowRef, 1100, "none", up, up, "none")
    move(rightBrowRef, 1100, "none", up, up, "none")
  }, [])

  // At night he is already asleep when you arrive. Otherwise he says hello,
  // once per visit.
  const hasTime = time !== null
  useEffect(() => {
    if (!hasTime) return
    if (isNight) {
      setIsDozing(true)
      return
    }
    if (prefersStill()) return
    try {
      if (sessionStorage.getItem("avatar-waved")) return
      sessionStorage.setItem("avatar-waved", "1")
    } catch {
      // Storage can be blocked. Waving again does no harm.
    }
    wave()
  }, [hasTime, isNight, wave])

  // Nod off when nobody moves. By day any movement wakes him; at night it
  // takes a poke.
  useEffect(() => {
    if (!hasTime || prefersStill()) return
    let timer
    const restart = () => {
      clearTimeout(timer)
      timer = setTimeout(
        () => setIsDozing(true),
        isNight ? NIGHT_SLEEP_AFTER_MS : SLEEP_AFTER_MS
      )
    }
    let lastPoint
    const onActivity = (event) => {
      if (event.type === "pointermove") {
        // Browsers also send this when the page shifts under a still cursor.
        const point = `${event.clientX},${event.clientY}`
        const isStill = point === lastPoint || lastPoint === undefined
        lastPoint = point
        if (isStill) return
      }
      restart()
      if (isNight) return
      if (isAsleep) wakeUp()
      else setIsDozing(false)
    }
    restart()
    const events = ["pointermove", "pointerdown", "keydown", "scroll"]
    events.forEach((name) =>
      window.addEventListener(name, onActivity, { passive: true })
    )
    return () => {
      clearTimeout(timer)
      events.forEach((name) => window.removeEventListener(name, onActivity))
    }
  }, [hasTime, isNight, isAsleep, wakeUp])

  // Point the eyes and head at the cursor (or a tap).
  useEffect(() => {
    if (prefersStill()) return
    const onPointer = (event) => {
      const svg = svgRef.current
      if (!svg) return
      const box = svg.getBoundingClientRect()
      const dx = event.clientX - (box.left + box.width * FACE.x)
      const dy = event.clientY - (box.top + box.height * FACE.y)
      // Ease off with distance, so nearby movement still shows.
      const reach = Math.hypot(dx, dy) + 90
      svg.style.setProperty("--look-x", (dx / reach).toFixed(3))
      svg.style.setProperty("--look-y", (dy / reach).toFixed(3))
      look()
    }
    window.addEventListener("pointermove", onPointer, { passive: true })
    window.addEventListener("pointerdown", onPointer, { passive: true })
    return () => {
      window.removeEventListener("pointermove", onPointer)
      window.removeEventListener("pointerdown", onPointer)
    }
  }, [look])

  const poke = () => {
    look()
    peek()
    if (isAsleep) {
      wakeUp()
      return
    }
    if (glassesOff) return

    const now = Date.now()
    const isFresh = now - pokes.current.at > FORGET_POKES_AFTER_MS
    const count = isFresh ? 1 : pokes.current.count + 1
    pokes.current = { count, at: now }

    const shut = "scaleY(0.08)"
    if (count === 1) {
      move(blinkRef, 420, "none", shut, "none", shut, "none")
    } else if (count === 2) {
      const up = "translateY(-40px) rotate(-3deg)"
      move(leftBrowRef, 1300, "none", up, up, up, "none")
    } else if (count === 3) {
      const left = "rotate(-7deg)"
      const right = "rotate(7deg)"
      move(headRef, 650, "none", left, right, left, right, "none")
    } else if (count === 4) {
      const lean = "rotate(3deg)"
      move(bodyRef, 500, "none", lean, "rotate(-1deg)", "none")
      const up = "translateY(-34px)"
      move(leftBrowRef, 900, "none", up, up, "none")
      move(rightBrowRef, 900, "none", up, up, "none")
    } else {
      pokes.current = { count: 0, at: 0 }
      move(
        headRef,
        400,
        "none",
        "translateY(-20px)",
        "translateY(14px)",
        "none"
      )
      if (!prefersStill()) dropGlasses()
    }
  }

  const strumGuitar = () => {
    if (isDozing) wakeUp()
    hold()
    look()
    setChord({ name: strum(), id: Date.now() })
    move(headRef, 480, "none", "translateY(12px) rotate(5deg)", "none")
    move(strumRef, 320, "rotate(12deg)", "rotate(-12deg)", "none")
  }

  // What he is doing. Spotify comes first, then a visitor's strumming, then
  // the time of day.
  let activity = "sitting"
  if (isPlaying || isHolding) activity = "guitar"
  else if (isAsleep) activity = "sleeping"
  else if (isWaving) activity = "waving"
  else if (time?.part === "morning") activity = "coffee"
  else if (time?.part === "afternoon") activity = "laptop"
  else if (time?.part === "evening") activity = "guitar"

  return {
    refs: {
      svgRef,
      bodyRef,
      headRef,
      blinkRef,
      leftBrowRef,
      rightBrowRef,
      strumRef,
    },
    activity,
    chord,
    glassesOff,
    isLooking,
    isPeeking,
    poke,
    strumGuitar,
    time,
  }
}
