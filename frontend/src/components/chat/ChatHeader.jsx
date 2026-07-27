import { Bot } from "lucide-react";

export default function ChatHeader() {
  return (
    <div className="mb-8">

      <div className="flex items-center gap-4">

        <div className="bg-blue-600 p-3 rounded-xl text-white">
          <Bot size={28} />
        </div>

        <div>

          <h1 className="text-4xl font-bold">
            OneAgent AI
          </h1>

          <p className="text-gray-500">
            Secure AI Banking Assistant
          </p>

        </div>

      </div>

    </div>
  );
}