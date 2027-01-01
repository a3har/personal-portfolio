import * as Social from "constants/social"

export default function Contact() {
  return (
    <div className="w-full p-6 my-4 border border-blue-200 rounded dark:border-gray-800 bg-blue-50 dark:bg-blue-opaque">
      <h5 className="text-lg font-bold text-gray-900 md:text-xl dark:text-gray-100">
        Want to make a new friend? Let's talk.
      </h5>
      <p className="my-1 text-gray-800 dark:text-gray-200">
        Drop a "Hi" and lets find our shared interests.
      </p>
      <a
        href={`mailto:${Social.EMAIL_ID}?subject=Hi%20from%20your%20portfolio`}
        className="block w-full px-4 py-2 mt-4 font-bold text-center text-gray-900 break-words bg-green-400 rounded dark:bg-green-400 dark:text-gray-900"
      >
        {Social.EMAIL_ID}
      </a>
    </div>
  )
}
