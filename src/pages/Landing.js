import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import QRImage from "../assets/QR.png";
import "../landing.css";

function Landing() {
  const navigate = useNavigate();

  const [username, setUsername] = useState(""); // can be email or username
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    const input = username.trim().toLowerCase();
    const pass = password.trim();

    // ✅ Admin login
    if (input === "admin" && pass === "admin123") {
      navigate("/admin-dashboard");
      return;
    }

    // ✅ Users login
    const users = JSON.parse(localStorage.getItem("users")) || [];

    const loggedInUser = users.find((u) => {
      const savedEmail = (u.email || u.username || "").toLowerCase(); // some projects stored email in username
      const savedFullName = (u.fullName || "").toLowerCase();
      const savedUserName = (u.userId || u.userName || "").toLowerCase();

      // username from email before @
      const emailUserName = savedEmail.includes("@")
        ? savedEmail.split("@")[0]
        : savedEmail;

      return (
        (input === savedEmail ||
          input === emailUserName ||
          input === savedFullName ||
          input === savedUserName) &&
        u.password === pass
      );
    });

    // ❌ If user not found
    if (!loggedInUser) {
      alert("Invalid Username/Email or Password!");
      return;
    }

    // ✅ Save current logged in user
    localStorage.setItem("loggedInUser", JSON.stringify(loggedInUser));

    // ✅ Navigate to QR page with correct userId
    navigate("/qrpage", { state: { userId: loggedInUser.userId } });
  };

  return (
    <div
      className="landing-wrapper"
      style={{
        backgroundImage: `url(${QRImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        width: "100%",
        height: "100vh",
      }}
    >
      <div className="landing-title">
        <h1>
          TRACK <span>&</span> ASSIST
        </h1>
        <p>A QR Based Smart Identity and Safety System</p>
      </div>

      <div className="landing-card">
        <h2 className="landing-heading">Login</h2>

        <form className="landing-form" onSubmit={handleLogin}>
          <input
            type="text"
            placeholder="Email / Username"
            required
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit">Login</button>
        </form>

        <div className="landing-links">
          <Link to="/forgot-password">Forgot Password? Click Here</Link>
        </div>

        <p className="landing-footer">
          New user? <Link to="/register">Create Account</Link>
        </p>
      </div>
    </div>
  );
}

export default Landing;
