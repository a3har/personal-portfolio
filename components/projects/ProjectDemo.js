import Link from "next/link"

import styles from "@/styles/Projects.module.css"

// Shared frame for a project: who, what, and a small piece of it to play with.
// `story` is the name of its page under /projects, if it has one.
// `ended` says so when a project is no longer running.
export default function ProjectDemo({
  id,
  title,
  Icon,
  tags,
  color,
  link,
  story,
  ended,
  children,
  intro,
}) {
  return (
    <section
      id={id}
      className="w-full min-w-0 mb-20"
      style={{ scrollMarginTop: "8rem" }}
    >
      <div className="flex items-center mb-2">
        {Icon && <Icon className="flex-none w-8 h-8 mr-3" />}
        <h3 className="text-xl font-bold tracking-tight text-black md:text-2xl dark:text-white">
          {title}
        </h3>
      </div>
      <p className="leading-7 text-gray-600 dark:text-gray-400">
        {intro}{" "}
        {story && (
          <Link
            href={`/projects/${story}`}
            className="mr-3 font-medium text-gray-900 underline whitespace-nowrap dark:text-gray-100"
          >
            Read the story
          </Link>
        )}
        {link && (
          <a
            className="font-medium text-gray-900 underline dark:text-gray-100"
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {link.label}
          </a>
        )}
      </p>
      <p className="mt-1 mb-5 text-sm text-gray-500">
        {tags.join(", ")}
        {ended && <span className="block mt-1">{ended}</span>}
      </p>
      <div className={styles.stage} style={{ backgroundColor: color }}>
        {children}
      </div>
    </section>
  )
}
