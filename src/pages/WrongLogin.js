import React from "react";
import { Link } from "react-router-dom";

function WrongLogin() {
  return (
    <div style={{
      height: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "#050a14",
      color: "white"
    }}>
      <div style={{
        width: "90%",
        maxWidth: "500px",
        background: "#171a2b",
        padding: "40px",
        borderRadius: "20px",
        textAlign: "center"
      }}>
        <h2>Invalid Username or Password ❌</h2>
        <p style={{ marginTop: "10px", opacity: 0.8 }}>
          Please enter correct login details.
        </p>

        <Link
          to="/"
          style={{
            display: "inline-block",
            marginTop: "20px",
            padding: "14px 25px",
            borderRadius: "12px",
            background: "#00b6ff",
            color: "black",
            fontWeight: "800",
            textDecoration: "none"
          }}
        >
          Try Again
        </Link>
      </div>
    </div>
  );
}

export default WrongLogin;
