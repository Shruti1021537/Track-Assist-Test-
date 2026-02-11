import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import QRImage from "../assets/QR.png";
import "../landing.css";

function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = (e) => {
    e.preventDefault();
    console.log("Registered Data:", formData);
    // Move to dashboard after registration
    navigate("/dashboard"); 
  };

  return (
    <div className="app-container">
      <div className="left-panel">
        <img src={QRImage} alt="QR" className="hero-image" />
      </div>

      <div className="right-panel">
        <div className="content-wrapper">
          <h1 className="main-title">
            CREATE <span className="alt-color">ACCOUNT</span>
          </h1>

          <p className="description">
            Sign up for your <span className="highlight">Smart Identity</span> today.
          </p>

          <div className="login-card">
            <h3>Register</h3>

            <form className="input-group" onSubmit={handleRegister}>
              <input 
                name="name" 
                type="text" 
                placeholder="Full Name" 
                className="input-field"
                required 
                onChange={handleChange} 
              />
              <input 
                name="email" 
                type="email" 
                placeholder="Email Address" 
                className="input-field"
                required 
                onChange={handleChange} 
              />
              <input 
                name="phone" 
                type="text" 
                placeholder="Phone Number" 
                className="input-field"
                required 
                onChange={handleChange} 
              />
              <input 
                name="password" 
                type="password" 
                placeholder="Password" 
                className="input-field"
                required 
                onChange={handleChange} 
              />
              
              <button type="submit" className="login-btn">
                Register
              </button>
            </form>

            <p className="footer-text">
              Already have an account?{" "}
              <Link to="/login" className="link">Login</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;