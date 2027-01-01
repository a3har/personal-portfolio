import { useEffect, useRef, useState } from "react"
import styles from "@/styles/Projects.module.css"

const PROVIDERS = [
  { id: "openai", name: "OpenAI", y: 36 },
  { id: "anthropic", name: "Anthropic", y: 110 },
  { id: "google", name: "Google", y: 184 },
]
const ROUND_TRIP = 1100

const route = (y) => `M70 110H150C200 110 190 ${y} 244 ${y}`

export default function GatewayDemo() {
  const [provider, setProvider] = useState(PROVIDERS[0])
  const [trip, setTrip] = useState(0)
  const [status, setStatus] = useState("idle")
  const timer = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  const choose = (next) => {
    clearTimeout(timer.current)
    setStatus("idle")
    setProvider(next)
  }

  const send = () => {
    clearTimeout(timer.current)
    setStatus("sending")
    setTrip((count) => count + 1)
    timer.current = setTimeout(() => setStatus("done"), ROUND_TRIP)
  }

  return (
    <>
      <div className={styles.questions}>
        {PROVIDERS.map((option) => (
          <button
            key={option.id}
            type="button"
            className={option === provider ? styles.buttonOn : styles.button}
            aria-pressed={option === provider}
            onClick={() => choose(option)}
          >
            {option.name}
          </button>
        ))}
      </div>
      <div className={`${styles.card} ${styles.gateway}`}>
        <pre className={styles.code}>
          <span>{"ai.chat({"}</span>
          <span className={styles.changed}>
            {`  provider: "${provider.id}",`}
          </span>
          <span>{'  message: "Hello!",'}</span>
          <span>{"})"}</span>
        </pre>
        <svg
          viewBox="0 0 350 220"
          className={styles.map}
          role="img"
          aria-label={`Your app talks to Zella, which passes the message to ${provider.name}`}
          fill="none"
          stroke="#000"
          strokeWidth="2.5"
          strokeLinecap="round"
        >
          {PROVIDERS.map((option) => (
            <path
              key={option.id}
              d={route(option.y)}
              stroke={option === provider ? "#000" : "#D1D5DB"}
              strokeDasharray={option === provider ? undefined : "2 7"}
            />
          ))}
          <path d={route(provider.y)} />
          {status === "sending" && (
            <circle
              key={trip}
              r="8"
              fill="#E11D48"
              className={styles.packet}
              style={{ offsetPath: `path("${route(provider.y)}")` }}
            />
          )}
          <g fill="#fff">
            <rect x="4" y="88" width="66" height="44" rx="8" />
            <rect x="104" y="82" width="70" height="56" rx="8" fill="#000" />
            {PROVIDERS.map((option) => (
              <rect
                key={option.id}
                x="244"
                y={option.y - 22}
                width="102"
                height="44"
                rx="8"
                fill={option === provider ? "#FDE68A" : "#fff"}
              />
            ))}
          </g>
          <g
            stroke="none"
            fill="#000"
            fontSize="15"
            fontWeight="600"
            textAnchor="middle"
          >
            <text x="37" y="115">
              App
            </text>
            <text x="139" y="115" fill="#fff">
              Zella
            </text>
            {PROVIDERS.map((option) => (
              <text key={option.id} x="295" y={option.y + 5}>
                {option.name}
              </text>
            ))}
          </g>
        </svg>
      </div>
      <div className={styles.actions}>
        <button type="button" className={styles.primary} onClick={send}>
          Send “Hello!”
        </button>
        <p className={styles.caption} aria-live="polite">
          {status === "done"
            ? `${provider.name} says hello back. (Pretend reply.)`
            : "Switch AI company and only one line of code changes."}
        </p>
      </div>
    </>
  )
}
