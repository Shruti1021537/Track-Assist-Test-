import React from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import "../accountCreated.css";

function AccountCreated() {
  const navigate = useNavigate();
  const location = useLocation();

  // Get userId passed from Register.js
  const userId = location.state?.userId;

  // Fetch user data from localStorage
  const users = JSON.parse(localStorage.getItem("users")) || [];
  const userData = users.find(u => u.id === userId) || { fullName: "User", username: "example@gmail.com" };

  const handleNextStep = () => {
    // Go to Step 2 (UserInfo page)
    navigate("/userinfo", { state: { user: userData } });
  };

  return (
    <div className="account-page">
      <div className="account-card">
        <h1 className="account-title">ACCOUNT CREATED ✅</h1>

        <p className="account-subtitle">
          Your account has been created successfully.
        </p>

        <div className="account-info">
          <p>
            <span>Name:</span> {userData.fullName}
          </p>
          <p>
            <span>Email:</span> {userData.username}
          </p>
        </div>

        <button className="next-btn" onClick={handleNextStep}>
          Next Step
        </button>

        <p className="account-footer">
          Already have an account?{" "}
          <Link to="/" className="login-link">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}

export default AccountCreated;
