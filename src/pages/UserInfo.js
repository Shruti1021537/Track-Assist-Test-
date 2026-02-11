import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./UserInfo.css";

function UserInfo() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [bloodGroup, setBloodGroup] = useState("");
  const [emergencyContact, setEmergencyContact] = useState("");
  const [address, setAddress] = useState("");
  const [medical, setMedical] = useState("");
  const [helpMessage, setHelpMessage] = useState("");

  const [photoFile, setPhotoFile] = useState(null);
  const [reportFile, setReportFile] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const userId = "TA-" + Math.floor(1000 + Math.random() * 9000);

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

      localStorage.setItem("profileInfo", JSON.stringify(res.data));

      navigate("/qr-page", { state: { userId: res.data.userId } });
    } catch (err) {
      console.error(err);
      alert("❌ Error saving profile. Make sure backend is running!");
    }
  };

  return (
    <div className="userinfo-page">
      <form className="userinfo-form" onSubmit={handleSubmit}>
        <h2 className="userinfo-title">REGISTER PROFILE DETAILS</h2>

        {/* Full Name */}
        <div className="line-field">
          <label className="line-label">Full Name :</label>
          <input
            type="text"
            placeholder="Enter Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        {/* Contact */}
        <div className="line-field">
          <label className="line-label">Contact Number :</label>
          <input
            type="text"
            placeholder="Enter Contact Number"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            required
          />
        </div>

        {/* Blood Group */}
        <div className="line-field">
          <label className="line-label">Blood Group :</label>
          <input
            type="text"
            placeholder="Enter Blood Group"
            value={bloodGroup}
            onChange={(e) => setBloodGroup(e.target.value)}
            required
          />
        </div>

        {/* Emergency */}
        <div className="line-field">
          <label className="line-label">Emergency Contact :</label>
          <input
            type="text"
            placeholder="Enter Emergency Contact"
            value={emergencyContact}
            onChange={(e) => setEmergencyContact(e.target.value)}
            required
          />
        </div>

        {/* Address */}
        <div className="line-field">
          <label className="line-label">Address :</label>
          <textarea
            placeholder="Enter Address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            required
          />
        </div>

        {/* Medical Condition */}
        <div className="line-field">
          <label className="line-label">Medical Condition :</label>
          <textarea
            placeholder="Enter Medical Condition"
            value={medical}
            onChange={(e) => setMedical(e.target.value)}
            required
          />
        </div>

        {/* Help Message */}
        <div className="line-field">
          <label className="line-label">Help Message :</label>
          <textarea
            placeholder="Enter Help Message"
            value={helpMessage}
            onChange={(e) => setHelpMessage(e.target.value)}
            required
          />
        </div>

        {/* Upload Photo */}
        <div className="line-field">
          <label className="line-label">Upload Photo :</label>
          <input type="file" onChange={(e) => setPhotoFile(e.target.files[0])} />
        </div>

        {/* Upload Report */}
        <div className="line-field">
          <label className="line-label">Upload Medical Report :</label>
          <input type="file" onChange={(e) => setReportFile(e.target.files[0])} />
        </div>

        {/* Button */}
        <button type="submit" className="userinfo-btn">
          SAVE & GENERATE QR
        </button>
      </form>
    </div>
  );
}

export default UserInfo;
