export default function TimelineCard({ step }) {
  return (
    <div className="border-l-4 border-blue-600 pl-4 py-3 mb-4 bg-white rounded shadow">
      <h3 className="font-bold">
        ✅ {step.step}
      </h3>

      <p className="text-sm text-gray-500">
        {step.status}
      </p>

      <p className="mt-2">
        {step.description}
      </p>
    </div>
  );
}