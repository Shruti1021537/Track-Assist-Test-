import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import QRImage from "../assets/QR.png";
import "../register.css";

function Register() {
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = (e) => {
  e.preventDefault();

  // Get existing users array or empty
  const users = JSON.parse(localStorage.getItem("users")) || [];

  // Add new user with unique ID
  const newUser = {
    id: Date.now(), // unique ID
    username: email, // you are using email as username
    password,
    fullName,
    profileCompleted: false,
    qrData: null,
  };

  users.push(newUser); // no duplicate check
  localStorage.setItem("users", JSON.stringify(users));

  // Pass user ID to next page
  navigate("/account-created", { state: { userId: newUser.id } });
};

  return (
    <div
      className="register-wrapper"
      style={{
        backgroundImage: `url(${QRImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        width: "100%",
        height: "100vh",
      }}
    >
      {/* TITLE */}
      <div className="register-title">
        <h1>
          CREATE <span>ACCOUNT</span>
        </h1>
        <p>A QR Based Smart Identity and Safety System</p>
      </div>

      {/* REGISTER CARD */}
      <div className="register-card">
        <div className="register-top">
          <span>STEP 1: REGISTER</span>
        </div>

        <form className="register-form" onSubmit={handleRegister}>
          <input
            type="text"
            placeholder="Full Name"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
          />

          <input
            type="email"
            placeholder="Email Address"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit">Next: Complete Profile</button>
        </form>

        <p className="register-footer">
          Already have an account? <Link to="/">Login</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
