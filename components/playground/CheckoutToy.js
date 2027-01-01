import { useState } from "react"
import styles from "@/styles/Playground.module.css"

const FREE_SHIPPING_AT = 50
const SHIPPING = 6
const BUNDLE_DISCOUNT = 0.1

const line = {
  fill: "#fff",
  stroke: "#000",
  strokeWidth: 2.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
}

const art = {
  kit: (
    <svg viewBox="0 0 48 48" {...line}>
      <path d="M12 7h24l-8 15h-8z" />
      <path d="M20 22h8v4l7 13a3 3 0 01-3 4H16a3 3 0 01-3-4l7-13z" />
      <path d="M16 34h16l3 6a2 2 0 01-2 3H15a2 2 0 01-2-3z" fill="#000" />
    </svg>
  ),
  beans: (
    <svg viewBox="0 0 48 48" {...line}>
      <path d="M13 12h22l3 31H10z" />
      <path d="M13 12l2-7h18l2 7z" fill="#000" />
      <ellipse cx="24" cy="28" rx="5" ry="7" transform="rotate(25 24 28)" />
      <path d="M26 22c-4 4 0 7-4 12" fill="none" />
    </svg>
  ),
  filters: (
    <svg viewBox="0 0 48 48" {...line}>
      <path d="M5 16h30L25 41H15z" />
      <path d="M9 11h30L29 36" fill="none" />
      <path d="M13 6h30L33 31" fill="none" />
    </svg>
  ),
  mug: (
    <svg viewBox="0 0 48 48" {...line}>
      <path d="M33 19h5a6 6 0 010 13h-5" fill="none" />
      <path d="M8 14h26v22a6 6 0 01-6 6H14a6 6 0 01-6-6z" />
      <path d="M8 24h26v6H8z" fill="#000" />
      <path d="M16 9c-2-3 2-3 0-6M25 9c-2-3 2-3 0-6" fill="none" />
    </svg>
  ),
}

const OFFERS = [
  { id: "beans", name: "Bag of beans", price: 14 },
  { id: "filters", name: "Paper filters", price: 6 },
  { id: "mug", name: "Stoneware mug", price: 16 },
]
const KIT = { id: "kit", name: "Pour-over kit", price: 38 }

const money = (n) => `$${n.toFixed(2)}`

export default function CheckoutToy() {
  const [added, setAdded] = useState([])
  const [placed, setPlaced] = useState(false)

  const toggle = (id) =>
    setAdded((ids) =>
      ids.includes(id) ? ids.filter((i) => i !== id) : [...ids, id]
    )

  const items = [KIT, ...OFFERS.filter((o) => added.includes(o.id))]
  const full = items.reduce((sum, item) => sum + item.price, 0)
  const isBundle = added.length === OFFERS.length
  const discount = isBundle ? full * BUNDLE_DISCOUNT : 0
  const subtotal = full - discount
  const isFree = subtotal >= FREE_SHIPPING_AT
  const total = subtotal + (isFree ? 0 : SHIPPING)
  const progress = Math.min(1, subtotal / FREE_SHIPPING_AT)
  const lift = Math.round((subtotal / KIT.price - 1) * 100)

  const reset = () => {
    setAdded([])
    setPlaced(false)
  }

  return (
    <>
      <div className={styles.card}>
        <div className={styles.shipping}>
          <p aria-live="polite">
            {isFree ? (
              <strong>You’ve got free shipping</strong>
            ) : (
              <>
                <strong>{money(FREE_SHIPPING_AT - subtotal)}</strong> away from
                free shipping
              </>
            )}
          </p>
          <div className={styles.road}>
            <div
              className={styles.truck}
              style={{ left: `calc((100% - 52px) * ${progress})` }}
            >
              <svg viewBox="0 0 52 32" width="52" height="32" {...line}>
                <path d="M2 4h29v20H2z" fill={isFree ? "#000" : "#fff"} />
                <path d="M31 11h10l8 7v6H31z" />
                <circle cx="12" cy="25" r="4.5" />
                <circle cx="40" cy="25" r="4.5" />
              </svg>
            </div>
          </div>
        </div>

        <div className={styles.checkout}>
          <div>
            <p className={styles.label}>Goes well with your kit</p>
            <ul className={styles.offers}>
              {OFFERS.map((offer) => {
                const isOn = added.includes(offer.id)
                return (
                  <li key={offer.id}>
                    <span className={styles.art}>{art[offer.id]}</span>
                    <span className={styles.grow}>
                      <strong>{offer.name}</strong>
                      <br />
                      {money(offer.price)}
                    </span>
                    <button
                      type="button"
                      className={isOn ? styles.buttonOn : styles.button}
                      aria-pressed={isOn}
                      aria-label={`${isOn ? "Remove" : "Add"} ${offer.name}`}
                      disabled={placed}
                      onClick={() => toggle(offer.id)}
                    >
                      {isOn ? "Added" : "Add"}
                    </button>
                  </li>
                )
              })}
            </ul>
            <p className={styles.hint}>
              {isBundle
                ? "All three added, so 10% comes off the order."
                : "Add all three and 10% comes off."}
            </p>
          </div>

          <div className={styles.summary}>
            <p className={styles.label}>Your order</p>
            {items.map((item) => (
              <p key={item.id} className={styles.row}>
                <span>{item.name}</span>
                <span>{money(item.price)}</span>
              </p>
            ))}
            {isBundle && (
              <p className={styles.row}>
                <span>Bundle discount</span>
                <span>−{money(discount)}</span>
              </p>
            )}
            <p className={styles.row}>
              <span>Shipping</span>
              <span>
                {isFree ? (
                  <>
                    <s>{money(SHIPPING)}</s> Free
                  </>
                ) : (
                  money(SHIPPING)
                )}
              </span>
            </p>
            <p className={styles.total}>
              <span>Total</span>
              <span>{money(total)}</span>
            </p>
            {placed ? (
              <div role="status">
                <p className={styles.hint}>
                  Order placed. Nothing was charged, and sadly nothing is coming
                  in the post.
                </p>
                <button type="button" className={styles.button} onClick={reset}>
                  Start again
                </button>
              </div>
            ) : (
              <button
                type="button"
                className={styles.primary}
                onClick={() => setPlaced(true)}
              >
                Place order
              </button>
            )}
          </div>
        </div>
      </div>
      <p className={styles.caption}>
        What the shop owner sees: order value{" "}
        {lift > 0 ? (
          <strong>
            {money(KIT.price)} to {money(subtotal)}, up {lift}%
          </strong>
        ) : (
          <strong>{money(KIT.price)}</strong>
        )}
      </p>
    </>
  )
}
