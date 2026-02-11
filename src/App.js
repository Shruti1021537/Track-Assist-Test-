import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Landing from "./pages/Landing";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import UserInfo from "./pages/UserInfo";
import AccountCreated from "./pages/AccountCreated";
import Profile from "./pages/Profile";
import NoAccount from "./pages/NoAccount";
import WrongLogin from "./pages/WrongLogin";
import ViewProfile from "./pages/ViewProfile";
import ScanQR from "./pages/ScanQR";
import QRPage from "./pages/QRPage";
import ForgotPassword from "./pages/ForgotPassword";


// ✅ Admin Pages
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* ✅ User Routes */}
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Landing />} />
        <Route path="/register" element={<Register />} />
        <Route path="/account-created" element={<AccountCreated />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/no-account" element={<NoAccount />} />
        <Route path="/wrong-login" element={<WrongLogin />} />

        <Route path="/userinfo" element={<UserInfo />} />

        {/* ✅ QR generation page */}
        <Route path="/qr-page" element={<QRPage />} />

        {/* ✅ Profile view (QR will open this) */}
        <Route path="/view/:id" element={<ViewProfile />} />
        <Route path="/user/:id" element={<ViewProfile />} />

        <Route path="/scan-qr" element={<ScanQR />} />

        {/* ✅ Admin Routes */}
        <Route path="/admin-login" element={<AdminLogin />} />
        <Route path="/admin" element={<AdminLogin />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        
        <Route path="/forgot-password" element={<ForgotPassword />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
