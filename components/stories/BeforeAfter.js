export function BeforeAfter({ task, customer, before, after }) {
  return (
    <div className="p-4 border border-gray-200 rounded dark:border-gray-800">
      <span className="block text-sm text-gray-500 line-through">{before}</span>
      <span className="block text-xl font-bold text-gray-900 dark:text-gray-100">
        {after}
      </span>
      <span className="block mt-2 text-sm leading-5 text-gray-700 dark:text-gray-300">
        {task}
      </span>
      <span className="block mt-1 text-sm text-gray-500">{customer}</span>
    </div>
  );
}

export function BeforeAfterGroup({ children }) {
  return <div className="grid gap-4 my-8 sm:grid-cols-3">{children}</div>;
}
