export default function Button({
  children,
  onClick,
  type = "button",
  variant = "primary",
  className = "",
}) {
  const base =
    "px-6 py-3 rounded-xl font-semibold transition duration-200";

  const variants = {
    primary:
      "bg-blue-600 hover:bg-blue-700 text-white shadow-md",
    secondary:
      "bg-white border border-gray-300 hover:bg-gray-100 text-gray-800",
    success:
      "bg-green-600 hover:bg-green-700 text-white",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${base} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
}