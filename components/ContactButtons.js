import * as Social from "constants/social";

export default function ContactButtons() {
  return (
    <div className="flex flex-wrap items-center mb-8 -mt-8">
      <a
        href={`mailto:${Social.EMAIL_ID}`}
        className="px-6 py-3 mr-4 text-sm font-medium text-white bg-black rounded-md hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200"
      >
        Contact me
      </a>
      <a
        href={Social.LINKEDIN_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="py-3 text-sm font-medium text-gray-600 underline hover:text-black dark:text-gray-400 dark:hover:text-white"
      >
        or find me on LinkedIn
      </a>
    </div>
  );
}
