import { useState } from "react"
import styles from "@/styles/Projects.module.css"

const CAFE = "Kettle & Crumb Café"

// Each `value` is listed in the same order as CARRIERS
const CARRIERS = [
  {
    name: "Harbor",
    note: "A fair price, but a flood would leave the café on its own.",
  },
  {
    name: "Union",
    note: "Costs the most, and it’s the only one that covers everything.",
  },
  {
    name: "Cedar",
    note: "The cheapest, but flood and broken equipment are left out.",
  },
]
const QUOTES = [
  { label: "Price a year", value: ["$4,200", "$4,850", "$3,900"] },
  { label: "Building", value: ["$500k", "$500k", "$400k"] },
  { label: "Injury claims", value: ["$1M", "$2M", "$1M"] },
  { label: "Flood", value: ["No", "Yes", "No"] },
  { label: "Broken equipment", value: ["Yes", "Yes", "No"] },
]
const MISTAKE = "Injury claims"
const WRONG_LIMIT = { $1M: "$500k", $2M: "$1M" }

const STEPS = ["Compare quotes", "Build the proposal", "Check the policy"]

function Compare({ chosen, onChoose, onNext }) {
  const [isCompared, setIsCompared] = useState(chosen !== null)

  if (!isCompared) {
    return (
      <>
        <p>
          Three insurers have sent quotes for the {CAFE}. Each one lays its PDF
          out differently.
        </p>
        <div className={styles.files}>
          {CARRIERS.map(({ name }, index) => (
            <div key={name} className={styles.file}>
              <strong>{name}</strong>
              {[90, 60, 75, 40, 85, 55].map((width, line) => (
                <i
                  key={line}
                  style={{ width: `${((width + index * 23) % 60) + 35}%` }}
                />
              ))}
            </div>
          ))}
        </div>
        <button
          type="button"
          className={styles.primary}
          onClick={() => setIsCompared(true)}
        >
          Line them up
        </button>
      </>
    )
  }

  return (
    <>
      <p>Now they’re easy to compare. Which one would you pick?</p>
      <table className={styles.quotes}>
        <thead>
          <tr>
            <td />
            {CARRIERS.map(({ name }, index) => (
              <th key={name} scope="col">
                <button
                  type="button"
                  className={index === chosen ? styles.buttonOn : styles.button}
                  aria-pressed={index === chosen}
                  onClick={() => onChoose(index)}
                >
                  {name}
                </button>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {QUOTES.map(({ label, value }) => (
            <tr key={label}>
              <th scope="row">{label}</th>
              {value.map((text, index) => (
                <td key={index}>
                  <span className={text === "No" ? styles.gap : undefined}>
                    {text}
                  </span>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <div className={styles.next}>
        <p aria-live="polite">
          {chosen === null
            ? "Gaps in cover are marked in red."
            : CARRIERS[chosen].note}
        </p>
        {chosen !== null && (
          <button type="button" className={styles.primary} onClick={onNext}>
            Go with {CARRIERS[chosen].name}
          </button>
        )}
      </div>
    </>
  )
}

function Check({ chosen, onRestart }) {
  const [guess, setGuess] = useState(null)
  const [isSent, setIsSent] = useState(false)
  const carrier = CARRIERS[chosen].name
  const isFound = guess === MISTAKE
  const quoted = QUOTES.find(({ label }) => label === MISTAKE).value[chosen]
  const issued = WRONG_LIMIT[quoted]

  return (
    <>
      <p>
        The owner said yes, and {carrier} has sent the final policy. One line
        doesn’t match the quote. Tap the one that’s wrong.
      </p>
      <div className={styles.match}>
        <p>
          <span />
          <span>Quote</span>
          <span>Policy</span>
        </p>
        {QUOTES.map(({ label, value }) => (
          <button
            key={label}
            type="button"
            disabled={isFound}
            className={isFound && label === MISTAKE ? styles.wrong : undefined}
            onClick={() => setGuess(label)}
          >
            <span>{label}</span>
            <span>{value[chosen]}</span>
            <span>{label === MISTAKE ? issued : value[chosen]}</span>
          </button>
        ))}
      </div>
      {isFound ? (
        <div className={styles.email} role="status">
          <p>
            <strong>To: {carrier}</strong>
          </p>
          <p>
            Your quote covers injury claims up to {quoted}, but the policy says{" "}
            {issued}. Please send a corrected policy.
          </p>
        </div>
      ) : null}
      <div className={styles.next}>
        <p aria-live="polite">
          {isSent
            ? "Sent. That’s one renewal done."
            : isFound
            ? "Caught it, and the email to fix it is already written."
            : guess
            ? `“${guess}” matches. Look again.`
            : "A mistake like this can cost an agency dearly if nobody notices."}
        </p>
        {isSent ? (
          <button type="button" className={styles.button} onClick={onRestart}>
            Start again
          </button>
        ) : isFound ? (
          <button
            type="button"
            className={styles.primary}
            onClick={() => setIsSent(true)}
          >
            Send it
          </button>
        ) : (
          <button
            type="button"
            className={styles.button}
            onClick={() => setGuess(MISTAKE)}
          >
            Find it for me
          </button>
        )}
      </div>
    </>
  )
}

function Proposal({ chosen, onNext }) {
  const get = (name) => QUOTES.find(({ label }) => label === name).value[chosen]
  const gaps = QUOTES.filter(
    ({ value }) => value[chosen] === "No"
  ).map(({ label }) => label.toLowerCase())
  const sections = [
    ["What you pay", `${get("Price a year")} for the year`, 1],
    [
      "What you’re covered for",
      `The building up to ${get("Building")}, and injury claims up to ${get(
        "Injury claims"
      )}`,
      2,
    ],
    [
      "What to think about",
      gaps.length
        ? `Not covered: ${gaps.join(" and ")}`
        : "Nothing is missing. Flood and broken equipment are both covered",
      4,
    ],
  ]

  return (
    <>
      <p>
        Here’s the proposal for the café owner. Every fact points back to its
        page in the quote.
      </p>
      <div className={styles.proposal}>
        <h4>Your insurance for the year ahead</h4>
        <p>Prepared for {CAFE}</p>
        {sections.map(([title, text, page], index) => (
          <div
            key={title}
            className={styles.section}
            style={{ animationDelay: `${0.3 + index * 0.5}s` }}
          >
            <strong>{title}</strong>
            <p>
              {text}. <mark>Quote, page {page}</mark>
            </p>
          </div>
        ))}
      </div>
      <div className={styles.next}>
        <p>Ready to send.</p>
        <button type="button" className={styles.primary} onClick={onNext}>
          Send to the owner
        </button>
      </div>
    </>
  )
}

export default function InsuranceDemo() {
  const [step, setStep] = useState(0)
  const [reached, setReached] = useState(0)
  const [chosen, setChosen] = useState(null)

  const goTo = (next) => {
    setStep(next)
    setReached(Math.max(reached, next))
  }

  const restart = () => {
    setStep(0)
    setReached(0)
    setChosen(null)
  }

  // Changing the quote means the later steps have to be done again
  const choose = (index) => {
    setChosen(index)
    setReached(0)
  }

  return (
    <>
      <div className={styles.steps}>
        {STEPS.map((name, index) => (
          <button
            key={name}
            type="button"
            className={index === step ? styles.buttonOn : styles.button}
            aria-current={index === step ? "step" : undefined}
            disabled={index > reached}
            onClick={() => setStep(index)}
          >
            {name}
          </button>
        ))}
      </div>
      <div className={`${styles.card} ${styles.desk}`}>
        {step === 0 && (
          <Compare chosen={chosen} onChoose={choose} onNext={() => goTo(1)} />
        )}
        {step === 1 && <Proposal chosen={chosen} onNext={() => goTo(2)} />}
        {step === 2 && <Check chosen={chosen} onRestart={restart} />}
      </div>
      <p className={styles.caption}>
        The real one also fills in forms, pulls claims out of old reports, finds
        insurers that want the business, and lets agencies build their own
        workflows.
      </p>
    </>
  )
}
