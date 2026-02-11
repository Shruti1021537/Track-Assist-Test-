import React, { useEffect, useRef, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { QRCodeCanvas } from "qrcode.react";
import html2canvas from "html2canvas";
import "./qrpage.css";

function QrPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const qrRef = useRef(null);

  const [profile, setProfile] = useState(null);

  // ✅ Your backend server IP

  useEffect(() => {
    // Try to get userId from navigation state
    const stateUserId = location.state?.userId;

    // If not found, fallback to localStorage
    const data = JSON.parse(localStorage.getItem("profileInfo"));

    if (!stateUserId && !data) {
      navigate("/userinfo"); // redirect if no info
      return;
    }

    // If stateUserId exists, create minimal profile object
    if (stateUserId) setProfile({ userId: stateUserId });
    else setProfile(data);
  }, [navigate, location.state]);

  if (!profile) return null;

  // ✅ Correct URL that points to ViewProfile
     const qrURL = `http://172.24.219.91:3000/view/${profile.userId}`;

  const downloadQR = async () => {
    const canvas = await html2canvas(qrRef.current);
    const link = document.createElement("a");
    link.download = `${profile.userId}-QR.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  return (
    <div className="qrpage-wrapper">
      <div className="qrpage-card">
        <h1>
          Digital ID: <span>{profile.userId}</span>
        </h1>

        <p className="qrpage-subtitle">
          Scan this QR to open the profile page with photo & report.
        </p>

        <div className="qr-area" ref={qrRef}>
          <QRCodeCanvas value={qrURL} size={220} />
        </div>

        <p className="qr-url">{qrURL}</p>

        <button className="qr-btn" onClick={downloadQR}>
          Download QR
        </button>
      </div>
    </div>
  );
}

export default QrPage;
