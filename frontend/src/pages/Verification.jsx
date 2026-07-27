import React from "react";
import { useNavigate } from "react-router-dom";

const Verification = () => {
  const navigate = useNavigate();

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f4f7fb",
      }}
    >
      <div
        style={{
          background: "white",
          padding: "40px",
          borderRadius: "12px",
          width: "400px",
          textAlign: "center",
          boxShadow: "0px 4px 15px rgba(0,0,0,0.1)",
        }}
      >
        <h2 style={{ color: "#006FCF" }}>
          Identity Verification
        </h2>

        <p>
          Enter the OTP sent to your registered mobile number.
        </p>

        <input
          type="text"
          placeholder="Enter OTP"
          style={{
            width: "100%",
            padding: "12px",
            marginTop: "20px",
            marginBottom: "20px",
          }}
        />

        <button
          onClick={() => navigate("/success")}
          style={{
            width: "100%",
            padding: "12px",
            background: "#006FCF",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Verify OTP
        </button>
      </div>
    </div>
  );
};

export default Verification;