const mongoose = require("mongoose");

const profileSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true, unique: true },
    name: String,
    contact: String,
    bloodGroup: String,
    emergencyContact: String,
    address: String,
    medical: String,
    helpMessage: String,

    // uploaded file paths
    photo: String,
    report: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Profile", profileSchema);
