import { useEffect, useState } from "react"
import { useRouter } from "next/router"

import { Fingers, Head } from "@/components/avatar/parts"
import { findEmptySpot } from "@/lib/findEmptySpot"
import { getKozhikodeTime } from "@/lib/kozhikode"
import styles from "@/styles/LivingAvatar.module.css"

const FIRST_PEEK_MS = 6000
const TIME_BETWEEN_MS = [25000, 45000]
// If the page moved before he got a proper look.
const AFTER_INTERRUPTION_MS = 5000
const MOST_PEEKS_PER_PAGE = 4
// If it's a bad moment, look again this much later.
const TRY_AGAIN_MS = 1000
// Scrolling has to have stopped for this long.
const SETTLED_MS = 700
// Smaller movements than this, in pixels, don't count as scrolling.
const JITTER = 4
// He stays away this long after the last key press.
const TYPING_MS = 5000

// He shows his eyes first, then the rest, and then goes.
const PEEP_MS = 900
const LOOK_MS = 3600
// Long enough to count as having been seen.
const GLIMPSE_MS = 1000
const CAUGHT_MS = 450
const LEAVE_MS = 500

const LARGE = {
  left: { width: 84, height: 124 },
  right: { width: 84, height: 124 },
  bottom: { width: 156, height: 84 },
}
const MEDIUM = {
  left: { width: 58, height: 86 },
  right: { width: 58, height: 86 },
  bottom: { width: 112, height: 60 },
}
// Fits the gap between two sections on a phone.
const SMALL = {
  left: { width: 44, height: 65 },
  right: { width: 44, height: 65 },
  bottom: { width: 86, height: 46 },
}

const isBadMoment = () => {
  if (document.hidden) return true
  // One of him is enough.
  const avatar = document.querySelector("[data-living-avatar]")
  if (!avatar) return false
  const box = avatar.getBoundingClientRect()
  return box.bottom > 0 && box.top < window.innerHeight
}

// Now and then he peeps in from the edge of the screen to see what you're
// reading. He only uses empty space, and ducks away when the page moves.
export default function AvatarPeek() {
  const { asPath } = useRouter()
  const [peek, setPeek] = useState(null)

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    let timer
    let count = 0
    let isOut = false
    let hasLooked = false
    let lastMoved = 0
    let lastTyped = 0
    let lastScroll = window.scrollY
    const later = (action, ms) => {
      clearTimeout(timer)
      timer = setTimeout(action, ms)
    }

    const leave = () => {
      if (!isOut) return
      isOut = false
      setPeek((current) => current && { ...current, stage: "leaving" })
      later(() => {
        setPeek(null)
        if (!hasLooked) {
          later(tryToPeek, AFTER_INTERRUPTION_MS)
          return
        }
        count += 1
        if (count >= MOST_PEEKS_PER_PAGE) return
        const [least, most] = TIME_BETWEEN_MS
        later(tryToPeek, least + Math.random() * (most - least))
      }, LEAVE_MS)
    }

    const tryToPeek = () => {
      const now = Date.now()
      const isBusy = now - lastMoved < SETTLED_MS || now - lastTyped < TYPING_MS
      const spot =
        !isBusy &&
        !isBadMoment() &&
        findEmptySpot(
          window.innerWidth < 768 ? [MEDIUM, SMALL] : [LARGE, MEDIUM]
        )
      if (!spot) {
        later(tryToPeek, TRY_AGAIN_MS)
        return
      }
      isOut = true
      hasLooked = false
      const isSleepy = getKozhikodeTime().part === "night"
      setPeek({
        spot,
        isSleepy,
        stage: "hidden",
        onCatch: () => {
          if (!isOut) return
          hasLooked = true
          setPeek((current) => current && { ...current, stage: "caught" })
          later(leave, CAUGHT_MS)
        },
      })
      const show = (stage) =>
        setPeek((current) => current && { ...current, stage })
      later(() => {
        show("peeping")
        later(() => {
          show("looking")
          later(() => {
            hasLooked = true
            later(leave, LOOK_MS - GLIMPSE_MS)
          }, GLIMPSE_MS)
        }, PEEP_MS)
      }, 50)
    }

    const onMove = () => {
      lastMoved = Date.now()
      leave()
    }
    const onScroll = () => {
      if (Math.abs(window.scrollY - lastScroll) < JITTER) return
      lastScroll = window.scrollY
      onMove()
    }
    const onType = () => {
      lastTyped = Date.now()
      leave()
    }

    later(tryToPeek, FIRST_PEEK_MS)
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onMove)
    window.addEventListener("input", onType)
    return () => {
      clearTimeout(timer)
      setPeek(null)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onMove)
      window.removeEventListener("input", onType)
    }
  }, [asPath])

  if (!peek) return null
  const { spot, stage } = peek
  const { side, left, top, width, height } = spot

  return (
    <div
      aria-hidden="true"
      className={styles.peek}
      data-side={side}
      data-stage={stage}
      style={{ left, top, width, height }}
    >
      <svg
        viewBox={side === "bottom" ? "250 0 660 355" : "470 -10 340 502"}
        fill="none"
        className={`${styles.avatar} ${styles.peeker}`}
        data-looking="true"
        data-peeking={stage === "looking" || stage === "caught"}
        data-sleepy={peek.isSleepy && stage !== "caught"}
        onClick={peek.onCatch}
      >
        {side === "bottom" ? (
          <>
            <Head />
            <g transform="translate(0 -425)">
              <Fingers x={262} />
              <Fingers x={730} />
            </g>
          </>
        ) : (
          <g transform="rotate(12 540 430)">
            <Head />
          </g>
        )}
      </svg>
    </div>
  )
}
