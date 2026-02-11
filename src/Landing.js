import React from "react";
import { useNavigate, Link } from "react-router-dom";
import QRImage from "../assets/QR.png";
import "../landing.css";

function Landing() {
  const navigate = useNavigate();

  // 1. ADD THIS FUNCTION
  const handleLogin = (e) => {
    e.preventDefault(); // Stops the page from refreshing
    navigate("/dashboard"); // Moves to the dashboard page
  };

  return (
    <div className="app-container">
      <div className="left-panel">
        <img src={QRImage} alt="QR" className="hero-image" />
      </div>

      <div className="right-panel">
        <div className="content-wrapper">
          <h1 className="main-title">
            TRACK <span className="alt-color">&</span> ASSIST
          </h1>
          <p className="description">
            A QR Based <span className="highlight">Smart Identity</span> and{" "}
            <span className="highlight">Safety System</span>
          </p>

          <div className="login-card">
            <h3>Login</h3>

            {/* 2. WRAP INPUTS IN A FORM TAG */}
            <form className="input-group" onSubmit={handleLogin}>
              <input type="text" placeholder="Username" required />
              <input type="password" placeholder="Password" required />
              
              {/* 3. ENSURE TYPE IS "SUBMIT" */}
              <button type="submit" className="login-btn">
                Login
              </button>
            </form>

            <p className="footer-text">
              New user?{" "}
              <Link to="/register" className="link">Register here</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Landing;