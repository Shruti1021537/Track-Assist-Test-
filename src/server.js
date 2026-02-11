// server.js
const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Simulated database
const users = {
  QR001: {
    name: "Shruti Lande",
    phone: "1234567890",
    address: "123 Street, City",
    photo: "/shruti.jpg" // In real app, could be a URL
  },
}

// API endpoint to get user by QR ID
app.get("/info/:id", (req, res) => {
  const id = req.params.id;
  const user = users[id];
  if (user) {
    res.json(user);
  } else {
    res.status(404).json({ message: "User not found" });
  }
});

// Start server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
