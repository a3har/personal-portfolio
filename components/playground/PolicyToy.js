import { useState } from "react"
import styles from "@/styles/Playground.module.css"

// Text in { } is the part that answers the question
const CLAUSES = [
  {
    id: "4.1",
    text:
      "Water damage. {We will pay for loss or damage caused by the sudden and accidental escape of water from any tank, pipe or fixed apparatus} at the Premises. We will not pay for loss caused by gradual leakage, wear and tear or lack of maintenance.",
  },
  {
    id: "4.2",
    text:
      "Flood. Notwithstanding clause 4.1, {loss caused by the overflow of any river, sea or storm drain is excluded unless the Flood Extension is shown in the Schedule}. The Schedule to this Policy shows no extensions.",
  },
  {
    id: "5.1",
    text:
      "Public liability. We will indemnify the Insured against {legal liability for accidental bodily injury to any member of the public at the Premises, up to $1,000,000 any one event}, inclusive of costs incurred with our consent.",
  },
  {
    id: "6.3",
    text:
      "Portable equipment. Theft away from the Premises is covered up to $2,000 any one item, {provided that the item was taken from a locked vehicle and was hidden from view} at the time of the loss.",
  },
]

const QUESTIONS = [
  {
    clause: "4.1",
    ask: "A pipe burst overnight",
    verdict: "Covered",
    answer: "A burst pipe is sudden and accidental. A slow drip would not be.",
  },
  {
    clause: "4.2",
    ask: "The river flooded the café",
    verdict: "Not covered",
    answer: "River flooding needs an add-on, and this policy doesn’t have it.",
  },
  {
    clause: "5.1",
    ask: "A customer slipped",
    verdict: "Covered",
    answer: "If the café is legally at fault, up to $1,000,000 for the event.",
  },
  {
    clause: "6.3",
    ask: "My laptop was stolen from my car",
    verdict: "It depends",
    answer: "Only if the car was locked and the laptop was out of sight.",
  },
]

export default function PolicyToy() {
  const [selected, setSelected] = useState(QUESTIONS[0])

  return (
    <>
      <div className={styles.questions}>
        {QUESTIONS.map((question) => (
          <button
            key={question.clause}
            type="button"
            className={question === selected ? styles.buttonOn : styles.button}
            aria-pressed={question === selected}
            onClick={() => setSelected(question)}
          >
            {question.ask}
          </button>
        ))}
      </div>
      <div className={styles.answer} aria-live="polite">
        <strong>{selected.verdict}</strong>
        <p>
          {selected.answer} <span>From clause {selected.clause}.</span>
        </p>
      </div>
      <div className={styles.policy}>
        <p>
          <strong>BUSINESS OWNERS POLICY. SECTION II: WHAT WE WILL PAY</strong>
        </p>
        {CLAUSES.map(({ id, text }) => {
          const [before, key, after] = text.split(/[{}]/)
          const isOn = id === selected.clause
          return (
            <p key={id} className={isOn ? styles.clauseOn : styles.clause}>
              {id} {before}
              <mark className={isOn ? styles.markOn : styles.mark}>{key}</mark>
              {after}
            </p>
          )
        })}
      </div>
      <p className={styles.caption}>
        Made-up policy with answers I wrote by hand. No AI is running here.
      </p>
    </>
  )
}
