import Link from "next/link";

// A card with a `story` opens that project's own page. Without one, it sends
// people to `href` in a new tab.
export default function ProjectCard({
  title,
  description,
  href,
  story,
  Icon,
  tags,
}) {
  const card = (
    <a
      className="w-full mb-4 hover:shadow"
      aria-label={title}
      {...(!story && { href, target: "_blank", rel: "noopener noreferrer" })}
    >
      <div className="flex items-center p-4 border border-gray-200 rounded dark:border-gray-800">
        <div className="h-full ">
          {Icon && <Icon className="w-8 ml-2 mr-4" />}
        </div>
        <div>
          <h4 className="text-lg font-bold tracking-tight text-gray-900 dark:text-gray-100">
            {title}
          </h4>
          <p className="leading-5 text-gray-700 dark:text-gray-300">
            {description}
          </p>
          <div className="flex pt-2 space-x-2 md:flex-row">
            {tags?.map((tag, idx) => (
              <p
                key={idx}
                className={`leading-5 dark:border text-gray-700 dark:text-gray-300 dark:bg-transparent rounded-md text-xs italic bg-gray-50  `}
              >
                {tag}
              </p>
            ))}
          </div>
          {story && (
            <p className="mt-2 text-sm font-medium text-gray-900 dark:text-gray-100">
              Read the story →
            </p>
          )}
        </div>
      </div>
    </a>
  );

  return story ? <Link href={`/projects/${story}`}>{card}</Link> : card;
}
