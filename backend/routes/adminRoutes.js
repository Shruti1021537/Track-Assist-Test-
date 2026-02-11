const express = require("express");
const router = express.Router();
const Profile = require("../models/Profile");

// ✅ Admin Login (fixed username/password)
router.post("/login", (req, res) => {
  const { username, password } = req.body;

  // ✅ You can change these anytime
  const ADMIN_USERNAME = "admin";
  const ADMIN_PASSWORD = "admin123";

  if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
    return res.json({ token: "admin-secret-token" });
  }

  return res.status(401).json({ message: "Invalid admin login" });
});

// ✅ Admin Stats
router.get("/stats", async (req, res) => {
  try {
    const totalProfiles = await Profile.countDocuments();
    res.json({ totalProfiles });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
