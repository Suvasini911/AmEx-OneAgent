import Card from "../ui/Card";
import StatusBadge from "../ui/StatusBadge";

export default function InfoCard({
  title,
  value,
  color = "blue",
}) {
  return (
    <Card className="hover:shadow-lg transition">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-gray-500 text-sm">
            {title}
          </p>

          <h3 className="text-2xl font-bold mt-2">
            {value}
          </h3>
        </div>

        <StatusBadge text="AI" color={color} />
      </div>
    </Card>
  );
}