import React, { useEffect, useMemo, useState } from "react";
import "./adminDashboard.css";

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState("activity");

  const [users, setUsers] = useState([]);
  const [sessions, setSessions] = useState([]);
  const [logouts, setLogouts] = useState([]);

  // ✅ Load all admin data from localStorage
  useEffect(() => {
    const savedUsers = JSON.parse(localStorage.getItem("users")) || [];
    const savedSessions = JSON.parse(localStorage.getItem("loginSessions")) || [];
    const savedLogouts = JSON.parse(localStorage.getItem("logoutSessions")) || [];

    setUsers(savedUsers);
    setSessions(savedSessions);
    setLogouts(savedLogouts);
  }, []);

  // ✅ Online users (based on loggedInUser)
  const onlineUsersCount = useMemo(() => {
    const loggedIn = JSON.parse(localStorage.getItem("loggedInUser"));
    return loggedIn ? 1 : 0;
  }, []);

  // ✅ Recent registered users (last 5)
  const recentUsers = useMemo(() => {
    return [...users].reverse().slice(0, 5);
  }, [users]);

  // ✅ Dummy Avg Session Time
  const avgSessionTime = "12m 45s";

  // ✅ Logout function
  const handleAdminLogout = () => {
    localStorage.removeItem("adminLoggedIn");
    window.location.href = "/";
  };

  // ✅ Clear all data
  const handleClearAllData = () => {
    const ok = window.confirm("Are you sure you want to clear ALL data?");
    if (!ok) return;

    localStorage.removeItem("users");
    localStorage.removeItem("profileInfo");
    localStorage.removeItem("loggedInUser");
    localStorage.removeItem("loginSessions");
    localStorage.removeItem("logoutSessions");

    alert("All data cleared successfully!");
    window.location.reload();
  };

  // ✅ Reports Data (based on users)
  const reportsData = useMemo(() => {
    return users.map((u, index) => ({
      sr: index + 1,
      email: u.username || "N/A",
      type: "Profile Created",
      status: "Active",
    }));
  }, [users]);

  return (
    <div className="admin-dashboard">
      {/* SIDEBAR */}
      <aside className="admin-sidebar">
        <h2 className="admin-logo">Track & Assist</h2>

        <nav className="admin-menu">
          <button
            className={`admin-menu-item ${
              activeTab === "activity" ? "active" : ""
            }`}
            onClick={() => setActiveTab("activity")}
          >
            📊 User Activity
          </button>

          <button
            className={`admin-menu-item ${
              activeTab === "locations" ? "active" : ""
            }`}
            onClick={() => setActiveTab("locations")}
          >
            📍 Locations
          </button>

          <button
            className={`admin-menu-item ${
              activeTab === "reports" ? "active" : ""
            }`}
            onClick={() => setActiveTab("reports")}
          >
            📄 Reports
          </button>

          <button
            className={`admin-menu-item ${
              activeTab === "settings" ? "active" : ""
            }`}
            onClick={() => setActiveTab("settings")}
          >
            ⚙️ Settings
          </button>
        </nav>
      </aside>

      {/* MAIN */}
      <main className="admin-main">
        {/* TOP BAR */}
        <div className="admin-topbar">
          <h1 className="admin-title">Track & Assist - Admin Panel</h1>

          <div className="admin-topbar-right">
            <input className="admin-search" placeholder="Search..." />
            <span className="admin-bell">🔔</span>
            <div className="admin-profile">👩</div>

            <button className="admin-logout" onClick={handleAdminLogout}>
              Logout
            </button>
          </div>
        </div>

        {/* ============================= */}
        {/* TAB CONTENT */}
        {/* ============================= */}

        {/* ✅ TAB 1: USER ACTIVITY */}
        {activeTab === "activity" && (
          <div className="admin-grid">
            {/* Chart */}
            <div className="admin-card admin-chart">
              <h3>User Activity Overview</h3>

              <div className="chart-placeholder">
                <div className="chart-line"></div>
                <div className="chart-bars">
                  <div></div>
                  <div></div>
                  <div></div>
                  <div></div>
                  <div></div>
                  <div></div>
                  <div></div>
                </div>
              </div>

              <div className="chart-labels">
                <span>Mon</span>
                <span>Tue</span>
                <span>Wed</span>
                <span>Thu</span>
                <span>Fri</span>
                <span>Sat</span>
                <span>Sun</span>
              </div>
            </div>

            {/* Stats */}
            <div className="admin-stats">
              <div className="admin-card stat-card">
                <div className="stat-left">
                  <span className="stat-icon">👥</span>
                  <span>Total Users</span>
                </div>
                <b>{users.length}</b>
              </div>

              <div className="admin-card stat-card">
                <div className="stat-left">
                  <span className="stat-icon">⏱️</span>
                  <span>Total Sessions</span>
                </div>
                <b>{sessions.length}</b>
              </div>

              <div className="admin-card stat-card">
                <div className="stat-left">
                  <span className="stat-icon">⏳</span>
                  <span>Avg. Session Time</span>
                </div>
                <b>{avgSessionTime}</b>
              </div>

              <div className="admin-card stat-card">
                <div className="stat-left">
                  <span className="stat-icon">🚪</span>
                  <span>Total Logouts</span>
                </div>
                <b>{logouts.length}</b>
              </div>
            </div>

            {/* Recent Users */}
            <div className="admin-card admin-recent">
              <h3>Recent Registered Users</h3>

              {recentUsers.length === 0 ? (
                <p className="muted">No users registered yet.</p>
              ) : (
                <ul className="recent-list">
                  {recentUsers.map((u, i) => (
                    <li key={i}>
                      <b>{u.fullName || "No Name"}</b>
                      <span>{u.username}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Online */}
            <div className="admin-card admin-online">
              <h3>Users Currently Online</h3>
              <p className="online-count">
                🟢 {onlineUsersCount} User Online Now
              </p>

              <p className="muted">
                (Online count is based on current loggedInUser)
              </p>
            </div>

            {/* Map */}
            <div className="admin-card admin-map">
              <h3>Current Visitors</h3>
              <div className="map-placeholder">Map Placeholder</div>
            </div>
          </div>
        )}

        {/* ✅ TAB 2: LOCATIONS */}
        {activeTab === "locations" && (
          <div className="admin-card admin-tab-page">
            <h2 className="tab-heading">📍 Locations</h2>
            <p className="muted center-text">
              This is where you will show live user location tracking later.
            </p>

            <div className="big-placeholder">
              Locations Map Placeholder
            </div>
          </div>
        )}

        {/* ✅ TAB 3: REPORTS */}
        {activeTab === "reports" && (
          <div className="admin-card admin-tab-page">
            <h2 className="tab-heading">📄 Reports</h2>
            <p className="muted center-text">
              Here you can show reports like scanned QR logs, missing alerts, etc.
            </p>

            <div className="table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Sr</th>
                    <th>Email</th>
                    <th>Report Type</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>
                  {reportsData.length === 0 ? (
                    <tr>
                      <td colSpan="4" className="muted center-text">
                        No reports available yet.
                      </td>
                    </tr>
                  ) : (
                    reportsData.slice(0, 10).map((r) => (
                      <tr key={r.sr}>
                        <td>{r.sr}</td>
                        <td>{r.email}</td>
                        <td>{r.type}</td>
                        <td>
                          <span className="status-active">✔ Active</span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ✅ TAB 4: SETTINGS */}
        {activeTab === "settings" && (
          <div className="admin-card admin-tab-page">
            <h2 className="tab-heading">⚙️ Settings</h2>

            <p className="muted center-text">
              Admin: Track & Assist <br />
              You can add settings like reset users, export data, etc.
            </p>

            <button className="danger-btn" onClick={handleClearAllData}>
              Clear All Data
            </button>
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;
