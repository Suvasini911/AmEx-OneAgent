import React, { useState } from "react";
import api from "../services/api";

import ChatHeader from "../components/chat/ChatHeader";
import InfoCard from "../components/chat/InfoCard";
import VirtualCard from "../components/chat/VirtualCard";

import Button from "../components/ui/Button";
import Card from "../components/ui/Card";

export default function Chat() {
  const [message, setMessage] = useState("");
  const [timeline, setTimeline] = useState([]);
  const [loading, setLoading] = useState(false);
  const [aiTyping, setAiTyping] = useState(false);

  const handleSend = async () => {
    if (!message.trim()) return;

    setLoading(true);
    setAiTyping(true);
    setTimeline([]);

    try {
      const res = await api.post("/chat", {
        message,
      });

      setTimeout(() => {
        setTimeline(res.data.timeline);
        setLoading(false);
        setAiTyping(false);
      }, 1800);
    } catch (err) {
      console.error(err);
      alert("Backend Error");

      setLoading(false);
      setAiTyping(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 py-10 px-5">

      <div className="max-w-6xl mx-auto">

        <ChatHeader />

        {/* Customer Input */}

        <Card className="mb-8">

          <textarea
            rows={5}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Example: I lost my card while travelling in Singapore."
            className="w-full border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <Button
            onClick={handleSend}
            className="mt-5"
          >
            Analyze Request
          </Button>

        </Card>

        {/* Loading */}

        {loading && (
          <Card className="mb-8">

            <h2 className="text-xl font-bold">
              Processing Request...
            </h2>

          </Card>
        )}

        {/* AI Thinking */}

        {aiTyping && (
          <Card className="mb-8">

            <h2 className="text-2xl font-bold mb-4">
              🤖 OneAgent is analyzing...
            </h2>

            <p className="text-gray-600">
              ✔ Detecting customer intent
            </p>

            <p className="text-gray-600">
              ✔ Running fraud analysis
            </p>

            <p className="text-gray-600">
              ✔ Checking policy engine
            </p>

            <p className="text-gray-600">
              ✔ Preparing secure resolution
            </p>

          </Card>
        )}

        {/* AI Summary Cards */}

        {timeline.length > 0 && (

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">

            <InfoCard
              title="Intent"
              value={timeline[1]?.description || "-"}
            />

            <InfoCard
              title="Risk"
              value={timeline[2]?.description || "-"}
              color="yellow"
            />

            <InfoCard
              title="Policy"
              value="Eligible"
              color="green"
            />

            <InfoCard
              title="Action"
              value={timeline[4]?.description || "-"}
            />

          </div>

        )}

        {/* Timeline */}

        {timeline.length > 0 && (

          <Card className="mb-8">

            <h2 className="text-2xl font-bold mb-6">
              AI Decision Timeline
            </h2>

            {timeline.map((item, index) => (

              <div
                key={index}
                className="border-l-4 border-blue-600 pl-5 py-4 mb-5 bg-slate-50 rounded-lg"
              >

                <h3 className="font-bold text-lg">
                  ✅ {item.step}
                </h3>

                <p className="text-sm text-gray-500">
                  {item.status}
                </p>

                <p className="mt-2">
                  {item.description}
                </p>

              </div>

            ))}

          </Card>

        )}

        {/* Resolution */}

        {timeline.length > 0 && (

          <Card className="mb-8 bg-green-50 border border-green-300">

            <h2 className="text-2xl font-bold text-green-700">
              Resolution Completed
            </h2>

            <ul className="mt-5 space-y-3">

              <li>✅ Card Blocked Successfully</li>

              <li>✅ Fraud Monitoring Enabled</li>

              <li>✅ Virtual Card Generated</li>

              <li>✅ Replacement Card Requested</li>

              <li>✅ Customer Notification Sent</li>

            </ul>

          </Card>

        )}

        {/* Virtual Card */}

        {timeline.length > 0 && (

          <div className="flex justify-center">

            <VirtualCard />

          </div>

        )}

      </div>

    </div>
  );
}