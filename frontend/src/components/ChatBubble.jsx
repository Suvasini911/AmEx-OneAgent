export default function ChatBubble({ sender, message }) {
  const isUser = sender === "user";

  return (
    <div
      className={`flex ${isUser ? "justify-end" : "justify-start"} mb-4`}
    >
      <div
        className={`max-w-xl px-5 py-3 rounded-2xl shadow
        ${
          isUser
            ? "bg-blue-600 text-white"
            : "bg-white text-gray-800"
        }`}
      >
        <p>{message}</p>
      </div>
    </div>
  );
}s