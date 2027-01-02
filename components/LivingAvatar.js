import { useEffect, useRef, useState } from "react"
import useSWR from "swr"

import {
  BedBack,
  BedFront,
  Body,
  Coffee,
  Defs,
  GuitarArm,
  Head,
  HeldGuitar,
  Laptop,
  LeaningGuitar,
  Note,
  RaisedArm,
  SpotifyIcon,
  WavingHand,
  Zs,
} from "@/components/avatar/parts"
import { useAvatar } from "@/components/avatar/useAvatar"
import fetcher from "@/lib/fetcher"
import styles from "@/styles/LivingAvatar.module.css"

const DRAWING_OF = {
  sitting: "sitting and smiling",
  waving: "waving hello",
  coffee: "drinking coffee",
  laptop: "working on a laptop",
  guitar: "playing the guitar",
  sleeping: "asleep in bed",
}

const CAPTIONS = {
  sitting: "Should be asleep",
  waving: "Hello there",
  coffee: "Coffee first",
  laptop: "Probably coding",
  guitar: "Guitar time",
}

const captionFor = (activity, part, mood) => {
  if (activity === "sleeping") {
    return part === "night" ? "Fast asleep" : "Having a nap"
  }
  if (mood >= 5) return "Very annoyed"
  if (mood >= 3) return "Getting annoyed"
  return CAPTIONS[activity]
}

// How long the bed takes to slide away again.
const BED_LEAVES_IN_MS = 650

function useBed(isSleeping) {
  const [isHere, setIsHere] = useState(false)
  useEffect(() => {
    if (isSleeping) {
      setIsHere(true)
      return
    }
    const timer = setTimeout(() => setIsHere(false), BED_LEAVES_IN_MS)
    return () => clearTimeout(timer)
  }, [isSleeping])
  return isSleeping || isHere
}

const buttonProps = (label, onPress) => ({
  role: "button",
  tabIndex: 0,
  "aria-label": label,
  className: styles.button,
  onClick: onPress,
  onKeyDown: (event) => {
    if (event.key !== "Enter" && event.key !== " ") return
    event.preventDefault()
    onPress()
  },
})

export default function LivingAvatar({ className = "" }) {
  const { data } = useSWR("/api/now-playing", fetcher, {
    refreshInterval: 60000,
  })
  const isPlaying = Boolean(data?.isPlaying)
  const {
    refs,
    activity,
    chord,
    glassesOff,
    isLooking,
    isPeeking,
    mood,
    poke,
    strumGuitar,
    time,
  } = useAvatar({ isPlaying })

  const isSleeping = activity === "sleeping"
  const hasBed = useBed(isSleeping)
  const hasGuitar = activity === "guitar"
  const hasRaisedArm = activity === "waving" || activity === "coffee"

  // He picks the guitar up when it's strummed, which draws it somewhere else.
  // Keep the keyboard on it, so the next chord is one key press away.
  const guitarRef = useRef(null)
  const isOnGuitar = useRef(false)
  useEffect(() => {
    if (isOnGuitar.current) guitarRef.current?.focus({ preventScroll: true })
  }, [hasGuitar])
  const guitarButton = {
    ...buttonProps("Strum the guitar", strumGuitar),
    ref: guitarRef,
    onFocus: () => (isOnGuitar.current = true),
    // Being redrawn leaves without a blur; moving on to something else doesn't.
    onBlur: (event) => {
      if (event.target.isConnected) isOnGuitar.current = false
    },
  }

  return (
    <div className="flex flex-col items-center w-full">
      <svg
        ref={refs.svgRef}
        viewBox="0 0 1305 1927"
        fill="none"
        role="group"
        aria-label={`Drawing of Azhar ${DRAWING_OF[activity]}`}
        className={`${styles.avatar} ${className}`}
        data-living-avatar
        data-activity={activity}
        data-looking={isLooking && activity !== "sleeping"}
        data-playing={isPlaying}
        data-peeking={isPeeking}
        data-mood={isSleeping ? 0 : mood}
        data-glasses={glassesOff ? "off" : "on"}
      >
        <Defs />

        {!hasGuitar && (
          <g {...guitarButton}>
            <g className={styles.besideBed}>
              <LeaningGuitar />
            </g>
          </g>
        )}

        {hasBed && (
          <g className={styles.bedside} data-leaving={!isSleeping}>
            <BedBack />
          </g>
        )}

        <g ref={refs.bodyRef} className={styles.body}>
          <g className={styles.sitter}>
            <g onClick={poke} className={styles.button}>
              {hasGuitar && <GuitarArm />}
              {hasRaisedArm && <RaisedArm waving={activity === "waving"} />}
              <Body hideArm={hasGuitar || hasRaisedArm} />
              {activity === "waving" && <WavingHand />}
              {activity === "coffee" && <Coffee />}
              {activity === "laptop" && <Laptop />}
            </g>
          </g>

          {hasGuitar && (
            <g {...guitarButton}>
              <HeldGuitar strumRef={refs.strumRef} />
            </g>
          )}

          <g {...buttonProps("Poke Azhar", poke)}>
            <g className={styles.headToBed}>
              {" "}
              <g className={styles.nod}>
                <g ref={refs.headRef} className={styles.react}>
                  <Head
                    blinkRef={refs.blinkRef}
                    leftBrowRef={refs.leftBrowRef}
                    rightBrowRef={refs.rightBrowRef}
                  />
                </g>
              </g>
            </g>
          </g>
        </g>

        {hasBed && (
          <g
            className={`${styles.bedside} ${styles.button}`}
            data-leaving={!isSleeping}
            onClick={poke}
          >
            <BedFront />
          </g>
        )}

        {isSleeping && <Zs />}

        <g className="text-black dark:text-white">
          {isPlaying && (
            <>
              <Note className={styles.note} x={930} y={760} />
              <Note
                className={`${styles.note} ${styles.noteLate}`}
                x={1060}
                y={700}
                double
              />
            </>
          )}
          {hasGuitar && chord && (
            <text
              key={chord.id}
              x="1090"
              y="820"
              className={styles.chord}
              fill="currentColor"
              aria-hidden="true"
            >
              {chord.name}
            </text>
          )}
        </g>
      </svg>

      {/* Always takes up its line, so the page doesn't jump when it changes. */}
      <p className="flex items-center justify-center w-full h-6 mt-4 text-sm text-gray-500 dark:text-gray-400">
        {isPlaying ? (
          <a
            className="flex items-center max-w-full"
            href={data.songUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <SpotifyIcon className="flex-shrink-0 w-4 h-4 mr-2" />
            <span className="flex-shrink-0 mr-1">Playing along to</span>
            <span className="font-medium text-gray-800 truncate dark:text-gray-200">
              {data.title}
            </span>
            <span className="hidden ml-1 truncate sm:block">
              by {data.artist}
            </span>
          </a>
        ) : (
          time &&
          `${time.clock} in Kozhikode. ${captionFor(
            activity,
            time.part,
            mood
          )}.`
        )}
      </p>
    </div>
  )
}
