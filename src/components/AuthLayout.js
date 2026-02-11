import React from "react";
import QRImage from "../assets/QR.png";
import "../landing.css";

const AuthLayout = ({ children, title, description }) => {
  return (
    <div className="app-container">
      <div className="left-panel">
        <img src={QRImage} alt="QR" className="hero-image" />
      </div>

      <div className="right-panel">
        <div className="content-wrapper">
          <h1 className="main-title">TRACK <span className="alt-color">&</span> ASSIST</h1>
          <p className="description">{description}</p>
          
          <div className="login-card">
            <h3>{title}</h3>
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;