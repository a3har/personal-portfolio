import useSWR from "swr";
import { format } from "date-fns";

import fetcher from "@/lib/fetcher";

export default function RecentRepositories() {
  const { data } = useSWR("/api/github", fetcher);

  if (!data?.recent?.length) {
    return null;
  }

  return (
    <section className="w-full mt-16">
      <h2 className="mb-4 text-3xl font-bold tracking-tight text-black dark:text-white">
        Recently Updated
      </h2>
      <p className="mb-2 text-gray-600 dark:text-gray-400">
        The public repositories I pushed to last.
      </p>
      <ul>
        {data.recent.map((repo) => (
          <li
            key={repo.name}
            className="py-4 border-b border-gray-100 dark:border-gray-800"
          >
            <a
              className="font-medium text-gray-900 break-words dark:text-gray-100 hover:underline"
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {repo.name}
            </a>
            {repo.description && (
              <p className="text-gray-700 dark:text-gray-300">
                {repo.description}
              </p>
            )}
            <p className="mt-1 text-sm text-gray-500">
              {repo.language && `${repo.language}, `}
              {repo.language ? "updated" : "Updated"}{" "}
              {format(new Date(repo.pushedAt), "MMMM yyyy")}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
