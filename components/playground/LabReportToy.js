import { useEffect, useRef, useState } from "react"
import styles from "@/styles/Playground.module.css"

// `at` is how far down the page (in %) the row is printed
const ROWS = [
  {
    at: 34,
    raw: "Hb",
    name: "Haemoglobin",
    value: 13.1,
    unit: "g/dL",
    min: 13,
    max: 17,
  },
  {
    at: 43,
    raw: "T.L.C",
    name: "White blood cells",
    value: 11.8,
    unit: "10⁹/L",
    min: 4,
    max: 11,
  },
  {
    at: 52,
    raw: "PLT",
    name: "Platelets",
    value: 262,
    unit: "10⁹/L",
    min: 150,
    max: 410,
  },
  {
    at: 61,
    raw: "F.B.S",
    name: "Fasting glucose",
    value: 92,
    unit: "mg/dL",
    min: 70,
    max: 99,
  },
  {
    at: 70,
    raw: "25-OH Vit D",
    name: "Vitamin D",
    value: 16,
    unit: "ng/mL",
    min: 30,
    max: 100,
  },
]
const START = 47
const END = 96

const status = ({ value, min, max }) =>
  value < min ? "Low" : value > max ? "High" : "In range"

// The normal range fills the middle third of the bar
const position = ({ value, min, max }) =>
  Math.max(4, Math.min(96, 33 + ((value - min) / (max - min)) * 34))

export default function LabReportToy() {
  const [scan, setScan] = useState(START)
  const [view, setView] = useState("table")
  const paper = useRef(null)
  const frame = useRef(null)

  const stop = () => cancelAnimationFrame(frame.current)
  useEffect(() => stop, [])

  const moveTo = (percent) => setScan(Math.max(0, Math.min(END, percent)))

  const follow = (event) => {
    stop()
    const box = paper.current.getBoundingClientRect()
    moveTo(((event.clientY - box.top) / box.height) * 100)
  }

  const autoScan = () => {
    stop()
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setScan(END)
      return
    }
    const startedAt = performance.now()
    const tick = (now) => {
      const progress = Math.max(0, Math.min(1, (now - startedAt) / 2600))
      setScan(progress * END)
      if (progress < 1) frame.current = requestAnimationFrame(tick)
    }
    frame.current = requestAnimationFrame(tick)
  }

  const onKeyDown = (event) => {
    const steps = { ArrowDown: 3, ArrowRight: 3, ArrowUp: -3, ArrowLeft: -3 }
    if (event.key in steps) moveTo(scan + steps[event.key])
    else if (event.key === "Home") moveTo(0)
    else if (event.key === "End") moveTo(END)
    else return
    stop()
    event.preventDefault()
  }

  const isRead = (row) => scan >= row.at + 4
  const found = ROWS.filter(isRead)

  return (
    <>
      <div className={styles.lab}>
        <div className={styles.paper} ref={paper} onClick={follow}>
          <div className={styles.letterhead}>
            <strong>CITY CARE DIAGNOSTICS</strong>
            <span>2nd Floor, Station Rd.</span>
            <span>Pt: SAMPLE, A. &nbsp; Ref: Dr. K</span>
          </div>
          <div className={styles.columns}>
            <span>TEST</span>
            <span>RESULT</span>
            <span>REF.</span>
          </div>
          {ROWS.map((row) => (
            <div
              key={row.raw}
              className={`${styles.printed} ${isRead(row) ? styles.boxed : ""}`}
              style={{ top: `${row.at}%` }}
            >
              <span>{row.raw}</span>
              <span>{row.value}</span>
              <span>
                {row.min}-{row.max}
              </span>
            </div>
          ))}
          <div className={styles.stamp}>VERIFIED</div>
          <div className={styles.smallprint}>*** End of report ***</div>
          <div
            className={styles.scanner}
            style={{ top: `${scan}%` }}
            role="slider"
            tabIndex={0}
            aria-label="Scanner position"
            aria-orientation="vertical"
            aria-valuemin={0}
            aria-valuemax={END}
            aria-valuenow={Math.round(scan)}
            aria-valuetext={`${found.length} of ${ROWS.length} results read`}
            onKeyDown={onKeyDown}
            onClick={(event) => event.stopPropagation()}
            onPointerDown={(event) =>
              event.currentTarget.setPointerCapture(event.pointerId)
            }
            onPointerMove={(event) => {
              if (event.currentTarget.hasPointerCapture(event.pointerId))
                follow(event)
            }}
          >
            <span className={styles.grip}>Drag</span>
          </div>
        </div>

        <div className={styles.results}>
          <div className={styles.toolbar}>
            <span className={styles.grow}>
              {found.length} of {ROWS.length} read
            </span>
            {["table", "json"].map((name) => (
              <button
                key={name}
                type="button"
                className={view === name ? styles.buttonOn : styles.button}
                aria-pressed={view === name}
                onClick={() => setView(name)}
              >
                {name === "json" ? "JSON" : "Table"}
              </button>
            ))}
          </div>
          {view === "json" ? (
            <pre className={styles.json} tabIndex={0}>
              {found.length
                ? `[\n${found
                    .map(
                      (r) =>
                        `  { "test": "${r.name}",\n    "value": ${r.value},\n    "unit": "${r.unit}" }`
                    )
                    .join(",\n")}\n]`
                : "[]"}
            </pre>
          ) : (
            <ul className={styles.readings}>
              {ROWS.map((row) =>
                isRead(row) ? (
                  <li key={row.raw} className={styles.reading}>
                    <p>
                      <strong>{row.name}</strong>
                      <span>
                        {row.value} {row.unit}
                      </span>
                    </p>
                    <p>
                      <span className={styles.range}>
                        <i style={{ left: `${position(row)}%` }} />
                      </span>
                      <span
                        className={
                          status(row) === "In range" ? "" : styles.flagged
                        }
                      >
                        {status(row)}
                      </span>
                    </p>
                  </li>
                ) : (
                  <li key={row.raw} className={styles.waiting} />
                )
              )}
            </ul>
          )}
        </div>
      </div>
      <div className={styles.actions}>
        <button type="button" className={styles.primary} onClick={autoScan}>
          Scan it for me
        </button>
        <p className={styles.caption}>
          Made-up report. This one is scripted, not the real model.
        </p>
      </div>
    </>
  )
}
