import React from "react";
import { useNavigate } from "react-router-dom";

const Resolution = () => {
  const navigate = useNavigate();

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f4f7fb",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          background: "white",
          width: "500px",
          padding: "30px",
          borderRadius: "15px",
          boxShadow: "0 5px 20px rgba(0,0,0,0.1)",
        }}
      >
        <h1 style={{ color: "green", textAlign: "center" }}>
          ✅ Request Successfully Resolved
        </h1>

        <hr />

        <h3>Actions Completed</h3>

        <ul style={{ lineHeight: "2" }}>
          <li>✅ Card Blocked</li>
          <li>✅ Fraud Check Completed</li>
          <li>✅ Virtual Card Generated</li>
          <li>✅ Replacement Card Ordered</li>
          <li>✅ Email Notification Sent</li>
          <li>✅ SMS Notification Sent</li>
          <li>✅ Audit Log Created</li>
        </ul>

        <button
          onClick={() => navigate("/dashboard")}
          style={{
            marginTop: "20px",
            width: "100%",
            padding: "12px",
            background: "#006FCF",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Back to Dashboard
        </button>
      </div>
    </div>
  );
};

export default Resolution;