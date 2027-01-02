// A note for gaps only the author can fill. Visitors never see it: it shows
// while running the site locally and disappears in the production build.
export default function NeedsAzhar({ children }) {
  if (process.env.NODE_ENV === "production") return null;

  return (
    <div className="p-4 my-6 text-sm text-yellow-900 border-2 border-yellow-400 border-dashed rounded not-italic bg-yellow-50 dark:bg-transparent dark:text-yellow-200">
      <strong className="block mb-1 text-yellow-900 dark:text-yellow-200">
        Azhar to fill in
      </strong>
      {children}
    </div>
  );
}
