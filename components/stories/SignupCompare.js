const Row = ({ label, steps, highlight }) => (
  <div>
    <p className="mb-2 text-sm font-medium text-gray-500">{label}</p>
    <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
      {steps.map((step) => (
        <div
          key={step}
          className={`px-3 py-3 text-sm rounded border ${
            highlight
              ? "bg-green-50 border-green-200 text-green-900 dark:bg-transparent dark:border-green-700 dark:text-green-300"
              : "border-gray-200 text-gray-700 dark:border-gray-800 dark:text-gray-400"
          }`}
        >
          {step}
        </div>
      ))}
    </div>
  </div>
);

// Wording follows Outmarket's public launch post for Lite.
export default function SignupCompare() {
  return (
    <div className="my-8 space-y-5">
      <Row
        label="How insurance AI is usually bought"
        steps={["Long sales cycle", "Enterprise contract", "Lengthy setup"]}
      />
      <Row
        label="With Lite"
        steps={["Sign up on the website", "Pick a workflow", "Run it that day"]}
        highlight
      />
    </div>
  );
}
