import { useState } from "react"
import styles from "@/styles/Projects.module.css"

const line = {
  viewBox: "0 0 64 64",
  fill: "#fff",
  stroke: "#000",
  strokeWidth: 2.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
}

const PRODUCTS = {
  tent: {
    name: "Two-person tent",
    price: 120,
    goesWith: ["lantern", "backpack", "camera"],
    art: (
      <svg {...line}>
        <path d="M32 12L4 52h56z" />
        <path d="M32 12L22 52h20z" fill="#000" />
        <path d="M32 12l-3-6M32 12l3-6" />
      </svg>
    ),
  },
  lantern: {
    name: "Camp lantern",
    price: 28,
    goesWith: ["tent", "backpack", "tripod"],
    art: (
      <svg {...line}>
        <path d="M20 20C20 4 44 4 44 20" fill="none" />
        <path d="M18 20h28v6H18zM16 48h32v8H16z" fill="#000" />
        <path d="M20 26h24v22H20z" />
        <path d="M32 44c-7-4-3-9 0-14 3 5 7 10 0 14z" fill="#FDE047" />
      </svg>
    ),
  },
  backpack: {
    name: "Day backpack",
    price: 64,
    goesWith: ["tent", "camera", "lantern"],
    art: (
      <svg {...line}>
        <path d="M25 14c0-9 14-9 14 0" fill="none" />
        <path d="M14 56V28c0-20 36-20 36 0v28z" />
        <path d="M20 38h24v18H20z" fill="#000" />
        <path d="M20 29h24M32 38v6" stroke="#9CA3AF" />
      </svg>
    ),
  },
  camera: {
    name: "Film camera",
    price: 180,
    goesWith: ["film", "tripod", "backpack"],
    art: (
      <svg {...line}>
        <path d="M22 18l4-8h12l4 8" />
        <rect x="5" y="18" width="54" height="36" rx="5" />
        <path d="M5 28h54v14H5z" fill="#000" />
        <circle cx="32" cy="36" r="13" />
        <circle cx="32" cy="36" r="6" fill="#000" />
      </svg>
    ),
  },
  film: {
    name: "Roll of film",
    price: 12,
    goesWith: ["camera", "tripod", "backpack"],
    art: (
      <svg {...line}>
        <path d="M30 20h30v32H30z" />
        <path d="M36 26h18M36 46h18" strokeDasharray="1 6" />
        <path d="M17 6h10v6H17z" fill="#000" />
        <rect x="8" y="12" width="28" height="44" rx="3" />
        <path d="M8 26h28v16H8z" fill="#000" />
      </svg>
    ),
  },
  tripod: {
    name: "Travel tripod",
    price: 45,
    goesWith: ["camera", "film", "lantern"],
    art: (
      <svg {...line}>
        <path d="M32 24L14 58M32 24v34M32 24l18 34" fill="none" />
        <path d="M23 42h18" fill="none" />
        <path d="M27 14h10v12H27z" />
        <path d="M18 7h28v7H18z" fill="#000" />
      </svg>
    ),
  },
}

export default function RecommendationsDemo() {
  const [viewed, setViewed] = useState(["camera"])
  const current = viewed[viewed.length - 1]
  const product = PRODUCTS[current]

  return (
    <>
      <div className={`${styles.card} ${styles.shop}`}>
        <div className={styles.viewing} key={current} aria-live="polite">
          {product.art}
          <strong>{product.name}</strong>${product.price}
        </div>
        <div className={styles.shelf}>
          <p className={styles.label}>You may also like</p>
          <ul key={current}>
            {product.goesWith.map((id) => (
              <li key={id}>
                <button
                  type="button"
                  className={styles.pick}
                  onClick={() => setViewed((ids) => [...ids, id])}
                >
                  {PRODUCTS[id].art}
                  <span>{PRODUCTS[id].name}</span>${PRODUCTS[id].price}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className={styles.caption}>
        {viewed.length === 1 ? (
          "Pick a suggestion and the shelf changes to suit it."
        ) : (
          <>
            One suggestion led to another:{" "}
            <strong>{viewed.length} products viewed.</strong>
          </>
        )}
      </p>
    </>
  )
}
