import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

const Dashboard = () => {
  const navigate = useNavigate();

  const [data, setData] = useState(null);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const res = await api.get("/dashboard");
      setData(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  if (!data) {
    return <h2 style={{ textAlign: "center" }}>Loading Dashboard...</h2>;
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f4f7fb",
        padding: "30px",
        fontFamily: "Arial",
      }}
    >
      <h1 style={{ color: "#006FCF" }}>
        Welcome, {data.customer.name} 👋
      </h1>

      <p>{data.customer.email}</p>

      <div
        style={{
          marginTop: "25px",
          background: "#006FCF",
          color: "white",
          padding: "20px",
          borderRadius: "12px",
          width: "380px",
        }}
      >
        <h2>{data.card.type}</h2>

        <p>{data.card.number}</p>

        <p>Status: {data.card.status}</p>
      </div>

      <div
        style={{
          marginTop: "20px",
          background: "white",
          padding: "20px",
          width: "380px",
          borderRadius: "12px",
        }}
      >
        <h3>Reward Points</h3>

        <h2>{data.reward_points}</h2>
      </div>

      <div
        style={{
          marginTop: "20px",
          background: "white",
          padding: "20px",
          width: "450px",
          borderRadius: "12px",
        }}
      >
        <h3>Recent Requests</h3>

        <ul>
          {data.recent_requests.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>

      <button
        onClick={() => navigate("/chat")}
        style={{
          marginTop: "30px",
          padding: "12px 25px",
          background: "#006FCF",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      >
        🤖 Talk to AI Assistant
      </button>
    </div>
  );
};

export default Dashboard;