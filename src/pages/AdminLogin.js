import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./admin.css";

function AdminLogin() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleAdminLogin = (e) => {
    e.preventDefault();

    // ✅ Fixed Admin Credentials
    if (username === "admin" && password === "admin123") {
      alert("Admin Login Successful ✅");
      navigate("/admin-dashboard");
    } else {
      alert("Invalid Admin Username or Password ❌");
    }
  };

  return (
    <div className="admin-page">
      <form className="admin-card" onSubmit={handleAdminLogin}>
        <h2 className="admin-title">Admin Login</h2>

        <input
          type="text"
          placeholder="Admin Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Admin Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default AdminLogin;
