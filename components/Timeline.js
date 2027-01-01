import { useState } from "react"
import Image from "next/image"
import cx from "clsx"
import { YEARS } from "@/components/timeline/moments"

const FILTERS = [
  { id: "all", label: "All" },
  { id: "work", label: "Work" },
  { id: "life", label: "Life" },
]

const FOCUS =
  "focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-500"

// Shape as well as colour, so the two kinds can be told apart without colour.
const Mark = ({ type }) => (
  <span
    aria-hidden="true"
    className={cx(
      "block w-2.5 h-2.5",
      type === "work" ? "bg-yellow-500 rounded-sm" : "bg-pink-500 rounded-full"
    )}
  />
)

const countOf = (filter) =>
  YEARS.reduce(
    (total, { moments }) =>
      total + moments.filter((m) => filter === "all" || m.type === filter).length,
    0
  )

const Filters = ({ filter, onChange }) => (
  <div
    className="flex flex-wrap gap-2"
    role="group"
    aria-label="Filter the timeline"
  >
    {FILTERS.map(({ id, label }) => (
      <button
        key={id}
        type="button"
        aria-pressed={filter === id}
        onClick={() => onChange(id)}
        className={cx(
          "flex items-center px-3 py-2 text-sm font-medium border rounded-full",
          FOCUS,
          filter === id
            ? "bg-gray-900 border-gray-900 text-white dark:bg-gray-100 dark:border-gray-100 dark:text-black"
            : "border-gray-300 text-gray-700 hover:border-gray-900 dark:border-gray-700 dark:text-gray-300 dark:hover:border-gray-100"
        )}
      >
        {id !== "all" && (
          <span className="mr-2">
            <Mark type={id} />
          </span>
        )}
        {label}
        <span className="ml-2 font-normal opacity-70">{countOf(id)}</span>
      </button>
    ))}
  </div>
)

// Every year at a glance, oldest on the left. One mark per moment.
const Overview = ({ filter }) => (
  <nav
    aria-label="Jump to a year"
    className="flex items-end w-full mt-6 border-b border-gray-200 dark:border-gray-800"
  >
    {[...YEARS].reverse().map(({ year, moments }) => {
      // Life first, so the two kinds stack in the same order every year.
      const matches = moments
        .filter((m) => filter === "all" || m.type === filter)
        .sort((a, b) => a.type.localeCompare(b.type))
      const marks = (
        <>
          <span className="flex flex-col-reverse items-center gap-1">
            {matches.map((moment, i) => (
              <Mark key={i} type={moment.type} />
            ))}
          </span>
          <span className="mt-2 text-xs" aria-hidden="true">
            <span className="hidden sm:inline">{year}</span>
            <span className="sm:hidden">{String(year).slice(2)}</span>
          </span>
        </>
      )
      const className =
        "flex flex-col items-center justify-end flex-1 h-32 pb-2 rounded-t"

      return matches.length ? (
        <a
          key={year}
          href={`#timeline-${year}`}
          aria-label={`${year}, ${matches.length} ${
            matches.length === 1 ? "moment" : "moments"
          }`}
          className={cx(
            className,
            FOCUS,
            "text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-900"
          )}
        >
          {marks}
        </a>
      ) : (
        <span
          key={year}
          className={cx(className, "text-gray-400 dark:text-gray-600")}
        >
          {marks}
        </span>
      )
    })}
  </nav>
)

const Photo = ({ src, alt, tilt }) => {
  if (!src && process.env.SHOW_PHOTO_PLACEHOLDERS !== "true") return null

  return (
    <div
      className="relative w-full max-w-sm p-2 mt-4 mb-2 bg-white border border-gray-200 shadow-md dark:bg-gray-900 dark:border-gray-700"
      style={{ transform: `rotate(${tilt}deg)` }}
    >
      <div className="relative" style={{ paddingBottom: "66.667%" }}>
        {src ? (
          <Image
            src={src}
            alt={alt}
            layout="fill"
            objectFit="cover"
            sizes="384px"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center text-gray-600 border-2 border-gray-300 border-dashed bg-gray-50 dark:bg-black dark:border-gray-700 dark:text-gray-400">
            <svg
              className="w-8 h-8 mb-2"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M3 8a2 2 0 012-2h2l1.5-2h7L17 6h2a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
              <circle cx="12" cy="13" r="3.5" />
            </svg>
            <span className="text-sm font-medium">Photo needed</span>
            <span className="text-sm">{alt}</span>
          </div>
        )}
      </div>
    </div>
  )
}

const Moment = ({ moment, id, startOpen, tilt }) => {
  const { type, title, Icon, emoji, text, points, photo } = moment
  const hasDetails = Boolean(text || points)
  // Life moments are short, so they never need folding away.
  const canFold = type === "work" && hasDetails
  const [isOpen, setOpen] = useState(startOpen)

  return (
    <li className="relative flex pb-6">
      <span
        aria-hidden="true"
        className="absolute bottom-0 w-px bg-gray-200 top-10 left-5 dark:bg-gray-800"
      />
      <span
        aria-hidden="true"
        className={cx(
          "relative flex items-center justify-center flex-none w-10 h-10 mr-4 text-xl bg-white border-2",
          type === "work"
            ? "border-yellow-500 rounded-lg"
            : "border-pink-500 rounded-full"
        )}
      >
        {Icon ? <Icon className="w-6 h-6" /> : emoji}
      </span>
      <div className="flex-1 min-w-0 pt-2">
        <div className="relative flex items-start justify-between">
          <h5 className="font-medium text-gray-900 dark:text-gray-100">
            {title}
          </h5>
          {canFold && (
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={id}
              onClick={() => setOpen(!isOpen)}
              className={cx(
                "flex-none p-1 ml-2 text-gray-500 rounded dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100",
                FOCUS
              )}
            >
              {/* Stretches the click area over the whole row. */}
              <span className="absolute inset-0" aria-hidden="true" />
              <span className="sr-only">Details</span>
              <svg
                className={cx(
                  "w-4 h-4 transform transition-transform",
                  isOpen && "rotate-180"
                )}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>
          )}
        </div>
        {hasDetails && (
          <div
            id={id}
            hidden={canFold && !isOpen}
            className="mt-1 text-gray-700 dark:text-gray-400"
          >
            {text && <p>{text}</p>}
            {points && (
              <ul className="pl-5 space-y-1 list-disc">
                {points.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
            )}
          </div>
        )}
        {photo && <Photo {...photo} tilt={tilt} />}
      </div>
    </li>
  )
}

export default function Timeline() {
  const [filter, setFilter] = useState("all")

  return (
    <section className="w-full" aria-labelledby="timeline">
      <h3
        id="timeline"
        className="mt-8 mb-4 text-2xl font-bold tracking-tight text-black md:text-4xl dark:text-white"
      >
        Timeline
      </h3>
      <Filters filter={filter} onChange={setFilter} />
      <Overview filter={filter} />

      {YEARS.map(({ year, summary, moments }, yearIndex) => {
        const isVisible = (m) => filter === "all" || m.type === filter
        if (!moments.some(isVisible)) return null

        return (
          <section
            key={year}
            id={`timeline-${year}`}
            aria-labelledby={`timeline-${year}-heading`}
            className="year pt-10 sm:flex"
          >
            <div className="flex-none mb-4 sm:w-28">
              <h4
                id={`timeline-${year}-heading`}
                className="year-label text-3xl font-bold tracking-tight text-gray-900 dark:text-gray-100"
              >
                {year}
              </h4>
            </div>
            <div className="flex-1 min-w-0">
              {summary && filter === "all" && (
                <p className="mb-6 text-gray-700 sm:pt-1 dark:text-gray-400">
                  {summary}
                </p>
              )}
              <ul>
                {moments.map(
                  (moment, i) =>
                    isVisible(moment) && (
                      <Moment
                        key={i}
                        id={`timeline-${year}-${i}`}
                        moment={moment}
                        startOpen={yearIndex === 0}
                        tilt={yearIndex % 2 ? -1.5 : 1.5}
                      />
                    )
                )}
              </ul>
            </div>
          </section>
        )
      })}
      <style jsx>{`
        .year {
          scroll-margin-top: 5rem;
        }
        @media (min-width: 640px) {
          .year-label {
            position: sticky;
            top: 7.5rem;
          }
        }
      `}</style>
    </section>
  )
}
