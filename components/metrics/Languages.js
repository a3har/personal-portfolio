import useSWR from "swr";

import fetcher from "@/lib/fetcher";

const MAX_BARS = 5;

export default function Languages() {
  const { data } = useSWR("/api/github", fetcher);

  if (!data?.languages?.length) {
    return null;
  }

  // Languages used in a single repository are listed in words, not as tiny bars
  const bars = data.languages
    .filter(({ count }) => count > 1)
    .slice(0, MAX_BARS);
  const rest = data.languages.slice(bars.length).map(({ name }) => name);
  const max = data.languages[0].count;

  return (
    <section className="w-full mt-16">
      <h2 className="mb-4 text-3xl font-bold tracking-tight text-black dark:text-white">
        Most Used Languages
      </h2>
      <p className="mb-6 text-gray-600 dark:text-gray-400">
        Number of public repositories written mainly in each language.
      </p>
      <ul>
        {bars.map(({ name, count }) => (
          <li key={name} className="flex items-center mb-3">
            <span className="flex-shrink-0 w-24 text-gray-900 truncate sm:w-32 dark:text-gray-100">
              {name}
            </span>
            <span className="flex items-center flex-1">
              <span
                className="h-3 bg-blue-600 rounded-r dark:bg-blue-500"
                style={{ width: `${(count / max) * 90}%` }}
              />
              <span className="ml-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                {count}
              </span>
            </span>
          </li>
        ))}
      </ul>
      {rest.length > 0 && (
        <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">
          Also {rest.join(", ")}.
        </p>
      )}
    </section>
  );
}
