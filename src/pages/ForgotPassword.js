import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./forgotPassword.css";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const handleVerify = (e) => {
    e.preventDefault();

    // ✅ For now just show message
    alert("Verification link sent to: " + email);

    // You can later redirect if you want
    // navigate("/login");
  };

  return (
    <div className="auth-page">
      <div className="auth-box">
        <h1>Forgot Password</h1>
        <p>Enter your registered email to reset your password.</p>

        <form className="input-group" onSubmit={handleVerify}>
          <input
            type="email"
            className="input-field"
            placeholder="Enter Email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <button type="submit" className="login-btn">
            Verify Email
          </button>
        </form>

        <p className="footer-text">
          Back to <Link to="/login" className="link">Login</Link>
        </p>
      </div>
    </div>
  );
}
