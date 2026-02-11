import React from "react";
import { Link } from "react-router-dom";
import "../landing.css";

function NoAccount() {
  return (
    <div className="noaccount-page">
      <div className="noaccount-box">
        <h2>No Account Found ❌</h2>
        <p>
          You don't have an account yet. Please create an account first to login.
        </p>

        <Link to="/register" className="noaccount-btn">
          Create Account
        </Link>

        <p className="noaccount-footer">
          Already have an account? <Link to="/">Go back to Login</Link>
        </p>
      </div>
    </div>
  );
}
export default NoAccount;
