import Link from "next/link";

import Container from "@/components/Container";
import Icons from "@/components/Icons";
import { NAME } from "constants/app";

const Fact = ({ label, children }) => (
  <div>
    <dt className="text-sm text-gray-500">{label}</dt>
    <dd className="text-gray-900 dark:text-gray-100">{children}</dd>
  </div>
);

export default function StoryLayout({ children, frontMatter, next }) {
  const { title, hook, summary, role, when, builtWith, status, link, linkText } =
    frontMatter;
  const Icon = Icons[frontMatter.icon];

  return (
    <Container
      title={`${title} – ${NAME}`}
      description={summary}
      type="article"
    >
      <article className="w-full max-w-2xl mx-auto mb-16">
        <Link
          href="/projects"
          className="text-sm text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
        >
          ← All projects
        </Link>
        {Icon && (
          <div className="w-max p-2 mt-8 mb-4 -ml-2 bg-white rounded">
            <Icon className="w-12" />
          </div>
        )}
        <h1 className="mb-4 text-3xl font-bold tracking-tight text-black md:text-5xl dark:text-white">
          {title}
        </h1>
        <p className="text-xl leading-8 text-gray-600 dark:text-gray-400">
          {hook}
        </p>
        {status && (
          <p className="inline-block px-3 py-1 mt-6 text-sm text-yellow-900 bg-yellow-100 rounded">
            {status}
          </p>
        )}
        <dl className="grid grid-cols-1 gap-4 py-5 my-8 border-t border-b border-gray-200 sm:grid-cols-3 dark:border-gray-800">
          {role && <Fact label="My role">{role}</Fact>}
          {when && <Fact label="When">{when}</Fact>}
          {builtWith && <Fact label="Built with">{builtWith}</Fact>}
        </dl>
        <div className="w-full prose dark:prose-dark max-w-none">
          {children}
        </div>
        {link && (
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-4 py-2 mt-8 text-sm font-medium text-white bg-black rounded-md dark:bg-white dark:text-black"
          >
            {linkText}
          </a>
        )}
        {next && (
          <Link
            href={`/projects/${next.slug}`}
            className="block p-4 mt-12 border border-gray-200 rounded hover:shadow dark:border-gray-800"
          >
              <span className="text-sm text-gray-500">Next story</span>
              <span className="block text-lg font-bold tracking-tight text-gray-900 dark:text-gray-100">
                {next.title} →
              </span>
          </Link>
        )}
      </article>
    </Container>
  );
}
