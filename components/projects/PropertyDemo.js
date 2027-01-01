import { useState } from "react"
import styles from "@/styles/Projects.module.css"

const FLATS = [
  { id: "3A", rent: 1100, tenant: "Maya", state: "paid" },
  { id: "3B", rent: 1100, tenant: "Omar", state: "due" },
  { id: "2A", rent: 950, tenant: "Nina", state: "paid" },
  { id: "2B", rent: 950, tenant: null, state: "empty" },
  { id: "1A", rent: 800, tenant: "Theo", state: "due" },
  { id: "1B", rent: 800, tenant: "Ana", state: "paid" },
]
const LABELS = { paid: "Paid", due: "Rent due", empty: "To let" }

const money = (n) => `$${n.toLocaleString("en-US")}`

export default function PropertyDemo() {
  const [flats, setFlats] = useState(FLATS)
  const [selectedId, setSelectedId] = useState("3B")
  const flat = flats.find(({ id }) => id === selectedId)

  const update = (changes) =>
    setFlats((all) =>
      all.map((item) =>
        item.id === selectedId ? { ...item, ...changes } : item
      )
    )

  const sum = (list) => list.reduce((total, { rent }) => total + rent, 0)
  const collected = sum(flats.filter(({ state }) => state === "paid"))
  const possible = sum(flats)
  const isFull = collected === possible

  return (
    <div className={styles.property}>
      <div className={styles.building}>
        <div className={styles.roof} />
        <div className={styles.windows}>
          {flats.map(({ id, state }) => (
            <button
              key={id}
              type="button"
              className={`${styles.window} ${styles[state]}`}
              aria-pressed={id === selectedId}
              onClick={() => setSelectedId(id)}
            >
              {id}
              <small>{LABELS[state]}</small>
            </button>
          ))}
        </div>
        <div className={styles.door} />
      </div>
      <div className={`${styles.card} ${styles.ledger}`}>
        <p>
          <strong>{money(collected)}</strong> of {money(possible)} collected
        </p>
        <div className={styles.meter}>
          <i style={{ width: `${(collected / possible) * 100}%` }} />
        </div>
        <div aria-live="polite">
          <h4>Flat {flat.id}</h4>
          <p className={styles.hint}>
            {flat.state === "empty"
              ? `Nobody lives here yet. Rent is ${money(flat.rent)} a month.`
              : `${flat.tenant} rents this one for ${money(
                  flat.rent
                )} a month.`}
          </p>
        </div>
        {flat.state === "empty" && (
          <button
            type="button"
            className={styles.primary}
            onClick={() => update({ tenant: "Sam", state: "due" })}
          >
            Move Sam in
          </button>
        )}
        {flat.state === "due" && (
          <button
            type="button"
            className={styles.primary}
            onClick={() => update({ state: "paid" })}
          >
            Mark rent as paid
          </button>
        )}
        {flat.state === "paid" &&
          (isFull ? (
            <button
              type="button"
              className={styles.button}
              onClick={() => {
                setFlats(FLATS)
                setSelectedId("3B")
              }}
            >
              All lit up. Next month
            </button>
          ) : (
            <button type="button" className={styles.button} disabled>
              Nothing to do here
            </button>
          ))}
      </div>
    </div>
  )
}
