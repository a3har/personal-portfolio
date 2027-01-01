import { useState } from "react"
import styles from "@/styles/Projects.module.css"

const DISHES = [
  ["Tomato soup", 6],
  ["Margherita pizza", 11],
  ["Mushroom pasta", 12],
  ["Lemon tart", 7],
]

export default function MenuDemo() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <div className={`${styles.restaurant} ${isOpen ? styles.open : ""}`}>
        <div className={styles.awning} />
        <div className={styles.menu} aria-hidden={!isOpen}>
          <p className={styles.label}>Today’s menu</p>
          {DISHES.map(([name, price]) => (
            <p key={name} className={styles.row}>
              <span>{name}</span>
              <span>${price}</span>
            </p>
          ))}
        </div>
        <div className={`${styles.panel} ${styles.left}`} />
        <div className={`${styles.panel} ${styles.right}`} />
      </div>
      <button
        type="button"
        className={styles.primary}
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? "Close the doors" : "Peek at the menu"}
      </button>
    </>
  )
}
