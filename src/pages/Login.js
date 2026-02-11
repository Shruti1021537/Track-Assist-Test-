import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import QRImage from "../assets/QR.png";
import "../landing.css";

function Login() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    const inputUser = username.trim().toLowerCase();
    const inputPass = password.trim();

    // ✅ Admin login
    if (inputUser === "admin" && inputPass === "admin123") {
      localStorage.setItem("adminLoggedIn", "true");
      navigate("/admin-dashboard");
      return;
    }

    // ✅ Get users from localStorage
    const users = JSON.parse(localStorage.getItem("users")) || [];

    // ✅ Find matching user
    const loggedInUser = users.find((u) => {
      const savedEmail = (u.username || "").toLowerCase(); // email stored here
      const savedFullName = (u.fullName || "").toLowerCase();

      const emailUserName = savedEmail.includes("@")
        ? savedEmail.split("@")[0]
        : savedEmail;

      return (
        (inputUser === savedEmail ||
          inputUser === savedFullName ||
          inputUser === emailUserName) &&
        u.password === inputPass
      );
    });

    if (!loggedInUser) {
      alert("Invalid username/email or password!");
      return;
    }

    // ✅ Save logged in user
    localStorage.setItem("loggedInUser", JSON.stringify(loggedInUser));

    // ✅ SESSION COUNT (for admin dashboard)
    const oldSessions = Number(localStorage.getItem("loginSessions")) || 0;
    localStorage.setItem("loginSessions", String(oldSessions + 1));

    // ✅ Save last login time
    localStorage.setItem("lastLoginTime", new Date().toISOString());

    // ✅ Redirect to QR Page
    navigate("/qr-page");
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

export default Login;
