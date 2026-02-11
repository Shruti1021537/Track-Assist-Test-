import React, { useState } from "react";

export default function ScanResultUI() {
  const [hoverPrimary, setHoverPrimary] = useState(false);
  const [hoverSecondary, setHoverSecondary] = useState(false);

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        {/* Title */}
        <h2 style={styles.title}>Scan Successful</h2>

        {/* Profile Photo */}
        <div style={styles.imageWrapper}>
          <img
            src={`${process.env.PUBLIC_URL}/Profile.jpg`}
            alt="Profile"
            style={styles.profileImage}
          />
        </div>

        {/* Details */}
        <div style={styles.details}>
          <p><strong>Name :</strong> Shruti Lande</p>
          <p><strong>Address :</strong> 123, ABC Street, Mumbai</p>
          <p><strong>Mobile :</strong> 9876543210</p>
        </div>

        {/* Buttons */}
        <div style={styles.buttonContainer}>
          <button
            style={{
              ...styles.buttonPrimary,
              backgroundColor: hoverPrimary ? "#3551b5" : "#4a6cff",
            }}
            onMouseEnter={() => setHoverPrimary(true)}
            onMouseLeave={() => setHoverPrimary(false)}
          >
            Scan Again
          </button>

          <button
            style={{
              ...styles.buttonSecondary,
              backgroundColor: hoverSecondary ? "#b53a3a" : "#ff4a4a",
            }}
            onMouseEnter={() => setHoverSecondary(true)}
            onMouseLeave={() => setHoverSecondary(false)}
          >
            Exit
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    backgroundColor: "#f2f6ff",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    width: "350px",
    background: "linear-gradient(135deg, #ffffff, #e0f0ff)",
    borderRadius: "15px",
    padding: "25px",
    textAlign: "center",
    boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
  },
  title: {
    marginBottom: "20px",
    color: "#4a6cff",
    fontSize: "24px",
    fontWeight: "600",
  },
  imageWrapper: {
    width: "150px",
    height: "150px",
    margin: "0 auto 20px",
    borderRadius: "60%",
    overflow: "hidden",         // ensures circular cropping
    border: "3px solid #4a6cff",
    padding:"5px",
    backgroundColor:"#4a6cff",
    display:"flex",
    justifyContent:"center",
    alignItems:"center",
  },
  profileImage: {
    width: "100%",
    height: "100%",
    borderRadius: "50%",
    objectFit: "cover",      // fills container without distortion
    display:"block",
  },
  details: {
    textAlign: "left",
    fontSize: "16px",
    marginBottom: "25px",
    lineHeight: "1.5",
  },
  buttonContainer: {
    display: "flex",
    justifyContent: "space-between",
  },
  buttonPrimary: {
    flex: 1,
    marginRight: "10px",
    padding: "12px",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    transition: "0.3s",
  },
  buttonSecondary: {
    flex: 1,
    padding: "12px",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    transition: "0.3s",
  },
};