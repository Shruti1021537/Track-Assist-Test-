const express = require("express");
const multer = require("multer");
const Profile = require("../models/Profile");

const router = express.Router();

// ✅ Multer Storage Configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/"); // files will be saved in /uploads folder
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname); // unique filenames
  },
});

// ✅ File filter (only images and PDFs)
const fileFilter = (req, file, cb) => {
  const allowed = ["image/jpeg", "image/png", "image/jpg", "application/pdf"];
  if (allowed.includes(file.mimetype)) cb(null, true);
  else cb(new Error("Only JPG, PNG, PDF allowed"), false);
};

const upload = multer({ storage, fileFilter });

// ✅ POST: Create a new profile with photo & report
router.post(
  "/",
  upload.fields([
    { name: "photo", maxCount: 1 },
    { name: "report", maxCount: 1 },
  ]),
  async (req, res) => {
    try {
      const { userId, name, contact, bloodGroup, emergencyContact, address, medical, helpMessage } = req.body;

      const photo = req.files?.photo?.[0]?.filename || "";
      const report = req.files?.report?.[0]?.filename || "";

      const newProfile = new Profile({
        userId,
        name,
        contact,
        bloodGroup,
        emergencyContact,
        address,
        medical,
        helpMessage,
        photo,
        report,
      });

      await newProfile.save();
      res.json(newProfile);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: err.message });
    }
  }
);

// ✅ GET: Get profile by userId
router.get("/:userId", async (req, res) => {
  try {
    const profile = await Profile.findOne({ userId: req.params.userId });
    if (!profile) return res.status(404).json({ message: "Profile not found" });
    res.json(profile);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
