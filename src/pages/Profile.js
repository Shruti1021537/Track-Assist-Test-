// src/pages/Profile.js
import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Profile() {
  const navigate = useNavigate();

  // Form state
  const [userId, setUserId] = useState(""); // maybe from login
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [bloodGroup, setBloodGroup] = useState("");
  const [emergencyContact, setEmergencyContact] = useState("");
  const [address, setAddress] = useState("");
  const [medical, setMedical] = useState("");
  const [helpMessage, setHelpMessage] = useState("");

  const [photoFile, setPhotoFile] = useState(null);
  const [reportFile, setReportFile] = useState(null);

  // Form submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("userId", userId);
    formData.append("name", name);
    formData.append("contact", contact);
    formData.append("bloodGroup", bloodGroup);
    formData.append("emergencyContact", emergencyContact);
    formData.append("address", address);
    formData.append("medical", medical);
    formData.append("helpMessage", helpMessage);

    if (photoFile) formData.append("photo", photoFile);
    if (reportFile) formData.append("report", reportFile);

    try {
      const res = await axios.post("http://localhost:5000/profile", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      console.log("Profile saved:", res.data);

      // Navigate to QR page with userId
      navigate(`/qr/${res.data.userId}`);
    } catch (err) {
      console.error(err);
      alert("Error saving profile");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="text"
        placeholder="Contact"
        value={contact}
        onChange={(e) => setContact(e.target.value)}
      />
      {/* other fields */}
      <input type="file" onChange={(e) => setPhotoFile(e.target.files[0])} />
      <input type="file" onChange={(e) => setReportFile(e.target.files[0])} />
      <button type="submit">Submit Profile</button>
    </form>
  );
}

export default Profile;
