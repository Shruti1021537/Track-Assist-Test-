import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../components/AuthLayout";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("users")) || [];

    // ✅ Check user exists
    const foundUser = users.find(
      (u) => u.email === email && u.password === password
    );

    if (!foundUser) {
      navigate("/wrong-login"); // ❌ Wrong email/password
      return;
    }

    // ✅ Save logged in user
    localStorage.setItem("loggedInUser", JSON.stringify(foundUser));

    // ✅ Save login session for admin dashboard
    const sessions = JSON.parse(localStorage.getItem("loginSessions")) || [];
    sessions.push({
      email: foundUser.email,
      time: new Date().toLocaleString(),
    });
    localStorage.setItem("loginSessions", JSON.stringify(sessions));

    // ✅ Go to dashboard
    navigate("/dashboard");
  };

  return (
    <AuthLayout
      title="Login"
      description="A QR Based Smart Identity and Safety System."
    >
      <form onSubmit={handleSubmit} className="input-group">
        <input
          type="email"
          className="input-field"
          placeholder="Email Address"
          value={email}
          required
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          className="input-field"
          placeholder="Password"
          value={password}
          required
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit" className="login-btn">
          Login
        </button>
      </form>

      {/* ✅ Forgot Password Link */}
      <p className="footer-text" style={{ marginTop: "10px" }}>
        <Link to="/forgot-password" className="link">
          Forgot Password?
        </Link>
      </p>

      <p className="footer-text">
        New user?{" "}
        <Link to="/register" className="link">
          Register here
        </Link>
      </p>
    </AuthLayout>
  );
}
