import Link from "next/link"

import styles from "@/styles/Projects.module.css"

// Shared frame for a project: who, what, and a small piece of it to play with.
// `story` is the name of its page under /projects, if it has one.
export default function ProjectDemo({
  title,
  Icon,
  tags,
  color,
  link,
  story,
  children,
  intro,
}) {
  return (
    <section className="w-full min-w-0 mb-20">
      <div className="flex items-center mb-2">
        {Icon && <Icon className="flex-none w-8 h-8 mr-3" />}
        <h3 className="text-xl font-bold tracking-tight text-black md:text-2xl dark:text-white">
          {title}
        </h3>
      </div>
      <p className="leading-7 text-gray-600 dark:text-gray-400">
        {intro}{" "}
        {story && (
          <Link href={`/projects/${story}`}>
            <a className="mr-3 font-medium text-gray-900 whitespace-nowrap underline dark:text-gray-100">
              Read the story
            </a>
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
      <p className="mt-1 mb-5 text-sm text-gray-500">{tags.join(", ")}</p>
      <div className={styles.stage} style={{ backgroundColor: color }}>
        {children}
      </div>
    </section>
  )
}
