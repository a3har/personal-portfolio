import Link from "next/link"
import cx from "clsx"

// A home page card. `wide` puts the drawing beside the text on larger screens.
export default function ProjectCard({
  title,
  description,
  href,
  Icon,
  Art,
  color,
  tags,
  sunset,
  wide,
}) {
  return (
    <Link
      href={href}
      className={cx(
        "flex flex-col h-full overflow-hidden border border-gray-200 rounded-xl dark:border-gray-800 hover:border-gray-900 dark:hover:border-gray-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-500",
        wide && "sm:flex-row sm:col-span-2"
      )}
    >
      <div
        className={cx(
          "flex items-center justify-center flex-none px-4 py-5",
          wide && "sm:w-1/2"
        )}
        style={{ backgroundColor: color }}
      >
        <div className="w-full max-w-xs">
          <Art />
        </div>
      </div>
      <div className="flex flex-col justify-center flex-1 p-5">
        <h4 className="flex items-center text-lg font-bold leading-6 tracking-tight text-gray-900 dark:text-gray-100">
          <Icon className="flex-none w-6 h-6 mr-2" />
          {title}
          {sunset && (
            <span className="ml-2 text-sm font-normal tracking-normal text-gray-500 dark:text-gray-400">
              (sunset)
            </span>
          )}
        </h4>
        <p className="mt-2 leading-6 text-gray-700 dark:text-gray-300">
          {description}
        </p>
        <p className="pt-3 mt-auto text-sm text-gray-500 dark:text-gray-400">
          {tags.join(", ")}
        </p>
      </div>
    </Link>
  )
}
