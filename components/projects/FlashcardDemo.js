import { useState } from "react"
import styles from "@/styles/Projects.module.css"

const WORDS = [
  {
    word: "Garrulous",
    meaning: "Talks a lot, mostly about small things",
    example: "My garrulous barber knows the whole town.",
  },
  {
    word: "Laconic",
    meaning: "Uses very few words",
    example: "“Fine,” came the laconic reply.",
  },
  {
    word: "Ephemeral",
    meaning: "Lasts only a short time",
    example: "Free time with a toddler is ephemeral.",
  },
  {
    word: "Assiduous",
    meaning: "Works with great care and effort",
    example: "An assiduous student of guitar solos.",
  },
]

export default function FlashcardDemo() {
  const [index, setIndex] = useState(0)
  const [isFlipped, setIsFlipped] = useState(false)
  const { word, meaning, example } = WORDS[index]

  const next = () => {
    setIsFlipped(false)
    setIndex((index + 1) % WORDS.length)
  }

  return (
    <>
      {/* A new key per word, so the next answer never shows mid-flip */}
      <div className={styles.flashcard} key={word}>
        <button
          type="button"
          className={`${styles.flipper} ${isFlipped ? styles.flipped : ""}`}
          onClick={() => setIsFlipped(!isFlipped)}
        >
          <span className={styles.face} aria-hidden={isFlipped}>
            <strong>{word}</strong>
            <em>Tap to see what it means</em>
          </span>
          <span
            className={`${styles.face} ${styles.back}`}
            aria-hidden={!isFlipped}
          >
            <strong>{meaning}</strong>
            <em>{example}</em>
          </span>
        </button>
      </div>
      <button type="button" className={styles.primary} onClick={next}>
        Next word
      </button>
    </>
  )
}
