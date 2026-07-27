import React, { useEffect, useState } from "react";
import api from "../services/api";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

const chartData = [
  { day: "Mon", requests: 22 },
  { day: "Tue", requests: 35 },
  { day: "Wed", requests: 18 },
  { day: "Thu", requests: 40 },
  { day: "Fri", requests: 31 },
  { day: "Sat", requests: 27 },
  { day: "Sun", requests: 20 },
];

const StatCard = ({ title, value, icon }) => (
  <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition">
    <div className="text-3xl">{icon}</div>
    <h3 className="text-gray-500 mt-2">{title}</h3>
    <p className="text-3xl font-bold text-blue-600 mt-2">{value}</p>
  </div>
);

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    loadStats();
    loadAuditLogs();
  }, []);

  const loadStats = async () => {
    try {
      const res = await api.get("/admin/stats");
      setStats(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const loadAuditLogs = async () => {
    try {
      const res = await api.get("/audit");
      setLogs(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  if (!stats) {
    return (
      <div className="p-10 text-xl">
        Loading Dashboard...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <h1 className="text-4xl font-bold mb-8">
        📊 AI Operations Dashboard
      </h1>

      {/* Statistics Cards */}

      <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">

        <StatCard
          title="AI Requests"
          value={stats.total_requests}
          icon="🤖"
        />

        <StatCard
          title="Fraud Cases"
          value={stats.fraud_cases}
          icon="🛡"
        />

        <StatCard
          title="Lost Cards"
          value={stats.lost_cards}
          icon="💳"
        />

        <StatCard
          title="Resolution Time"
          value={stats.avg_resolution_time}
          icon="⚡"
        />

        <StatCard
          title="Success Rate"
          value={stats.ai_resolution_rate}
          icon="✅"
        />

      </div>

      {/* Analytics Chart */}

      <div className="bg-white rounded-xl shadow-md p-6 mt-10">

        <h2 className="text-2xl font-bold mb-6">
          AI Requests This Week
        </h2>

        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="requests"
              stroke="#2563eb"
              strokeWidth={3}
            />
          </LineChart>
        </ResponsiveContainer>

      </div>

      {/* Audit Logs */}

      <div className="bg-white rounded-xl shadow-md p-6 mt-10">

        <h2 className="text-2xl font-bold mb-6">
          Recent AI Decisions
        </h2>

        <table className="min-w-full border border-gray-300">

          <thead className="bg-gray-100">

            <tr>
              <th className="p-3 text-left">Intent</th>
              <th className="p-3 text-left">Risk</th>
              <th className="p-3 text-left">Action</th>
              <th className="p-3 text-left">Status</th>
            </tr>

          </thead>

          <tbody>

            {logs.length === 0 ? (
              <tr>
                <td
                  colSpan="4"
                  className="text-center p-6 text-gray-500"
                >
                  No audit records found.
                </td>
              </tr>
            ) : (
              logs.map((log) => (
                <tr key={log.id} className="border-t">

                  <td className="p-3">{log.intent}</td>

                  <td className="p-3">{log.risk}</td>

                  <td className="p-3">{log.action}</td>

                  <td className="p-3">{log.status}</td>

                </tr>
              ))
            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}