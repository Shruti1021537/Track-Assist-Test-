const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const profileRoutes = require("./routes/profileRoutes");
const User = require("./models/User");

const app = express();

// ✅ MIDDLEWARE
app.use(cors());
app.use(express.json());

// ✅ Serve uploaded files
app.use("/uploads", express.static("uploads"));

// ✅ Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/trackDB")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB connection error:", err));

// ✅ Routes
app.use("/profile", profileRoutes);

/* ======================================================
   ✅ USER REGISTER (MongoDB)
====================================================== */
app.post("/register", async (req, res) => {
  try {
    const { username, password } = req.body;

    const existingUser = await User.findOne({ username });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const newUser = new User({ username, password });
    await newUser.save();

    res.json({ message: "Account Created Successfully ✅" });
  } catch (err) {
    res.status(500).json({ message: "Register error", error: err.message });
  }
});

/* ======================================================
   ✅ USER LOGIN (MongoDB)
====================================================== */
app.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;

    const user = await User.findOne({ username, password });
    if (!user) {
      return res.status(401).json({ message: "Invalid login ❌" });
    }

    res.json({ message: "Login success ✅", user });
  } catch (err) {
    res.status(500).json({ message: "Login error", error: err.message });
  }
});

/* ======================================================
   ✅ ADMIN API: GET TOTAL USERS COUNT
====================================================== */
app.get("/admin/total-users", async (req, res) => {
  try {
    const total = await User.countDocuments();
    res.json({ total });
  } catch (err) {
    res.status(500).json({ message: "Error", error: err.message });
  }
});

/* ======================================================
   ✅ ADMIN API: USERS CREATED PER DAY (GRAPH)
====================================================== */
app.get("/admin/users-graph", async (req, res) => {
  try {
    const data = await User.aggregate([
      {
        $group: {
          _id: {
            $dateToString: { format: "%Y-%m-%d", date: "$createdAt" },
          },
          count: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    res.json(data);
  } catch (err) {
    res.status(500).json({ message: "Error", error: err.message });
  }
});

/* ======================================================
   ✅ ADMIN API: GET ALL USERS LIST
====================================================== */
app.get("/admin/users", async (req, res) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: "Error", error: err.message });
  }
});

// ✅ Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`Backend running on http://localhost:${PORT}`)
);
