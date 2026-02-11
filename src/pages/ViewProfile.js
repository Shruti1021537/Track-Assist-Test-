import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "./viewprofile.css";

function ViewProfile() {
  const { id } = useParams();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  // ✅ Backend URL
  const BACKEND_URL = "http://172.24.219.91:5000";

  useEffect(() => {
    setLoading(true);

    fetch(`${BACKEND_URL}/profile/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Profile not found");
        return res.json();
      })
      .then((data) => {
        setProfile(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Fetch Error:", err);
        setProfile(null);
        setLoading(false);
      });
  }, [id]);

  if (loading)
    return (
      <p className="loading-text">
        Loading profile...
      </p>
    );

  if (!profile)
    return (
      <div className="notfound-box">
        <h2>Profile not found ❌</h2>
        <p>ID "{id}" not found in database.</p>
      </div>
    );

  return (
    <div className="view-wrapper">
      <div className="view-card">

        {/* ✅ PHOTO FIRST */}
        {profile.photo && profile.photo.trim() !== "" && (
          <div className="photo-box">
            <img
              src={`${BACKEND_URL}/uploads/${profile.photo}`}
              alt="User"
              className="profile-photo"
            />
          </div>
        )}

        {/* ✅ NAME BIG */}
        <h1 className="profile-name">{profile.name}</h1>
        <p className="profile-id">Digital ID: {profile.userId}</p>

        {/* ✅ DETAILS */}
        <div className="details-list">

          <div className="detail-item">
            <span className="label">📞 Contact</span>
            <span className="value">{profile.contact}</span>
          </div>

          <div className="detail-item">
            <span className="label">🩸 Blood Group</span>
            <span className="value">{profile.bloodGroup}</span>
          </div>

          <div className="detail-item">
            <span className="label">🚨 Emergency</span>
            <span className="value">{profile.emergencyContact}</span>
          </div>

          <div className="detail-item full">
            <span className="label">🏠 Address</span>
            <span className="value">{profile.address}</span>
          </div>

          <div className="detail-item full">
            <span className="label">🩺 Medical Condition</span>
            <span className="value">{profile.medical}</span>
          </div>

        </div>

        {/* ✅ MEDICAL REPORT LAST */}
        {profile.report && profile.report.trim() !== "" && (
          <div className="report-box">
            <h3>📄 Medical Report</h3>

            {profile.report.endsWith(".pdf") ? (
              <a
                className="report-link"
                href={`${BACKEND_URL}/uploads/${profile.report}`}
                target="_blank"
                rel="noreferrer"
              >
                View Medical Report (PDF)
              </a>
            ) : (
              <img
                src={`${BACKEND_URL}/uploads/${profile.report}`}
                alt="Report"
                className="report-img"
              />
            )}
          </div>
        )}

      </div>
    </div>
  );
}

export default ViewProfile;
