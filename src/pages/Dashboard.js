// src/pages/Dashboard.js
import React, { useEffect, useRef, useState } from "react";
import { QRCodeCanvas } from "qrcode.react";
import "../dashboard.css";

function Dashboard() {
  const [info, setInfo] = useState(null);
  const qrRef = useRef();

  useEffect(() => {
    const saved = localStorage.getItem("profileInfo");
    if (saved) setInfo(JSON.parse(saved));
  }, []);

  if (!info) return <p>Loading...</p>;

  const handleDownloadQR = () => {
    const canvas = qrRef.current.querySelector("canvas");
    const url = canvas.toDataURL("image/png");
    const link = document.createElement("a");
    link.href = url;
    link.download = `${info.name || "QR_ID"}.png`;
    link.click();
  };

  return (
    <div className="dash-page">
      <div className="id-card animate-card">
        <h2 className="id-title">Your QR ID</h2>

        <div className="id-qr" ref={qrRef}>
          <QRCodeCanvas
            value={`http://localhost:3000/view/${info.userId}`} // Dynamic userId
            size={250}
            bgColor="#ffffff"
            fgColor="#000000"
            includeMargin={true}
          />
        </div>

        <button className="download-btn" onClick={handleDownloadQR}>
          Download QR ID
        </button>
      </div>
    </div>
  );
}

export default Dashboard;
