import React, { useEffect, useState } from "react";
import { Html5QrcodeScanner } from "html5-qrcode";
import "./QRScanner.css";

function QRScanner() {
  const [scanResult, setScanResult] = useState("");

  useEffect(() => {
    const scanner = new Html5QrcodeScanner(
      "reader",
      {
        fps: 10,
        qrbox: 250,
      },
      false
    );

    scanner.render(
      (decodedText) => {
        setScanResult(decodedText);

        // Stop scanner after success
        scanner.clear();

        // Only show URL (your requirement)
        // If it is your UserInfo URL, auto-open
        if (decodedText.includes("/userinfo/")) {
          window.location.href = decodedText;
        }
      },
      (error) => {
        // ignore scanning errors
      }
    );

    return () => {
      scanner.clear().catch(() => {});
    };
  }, []);

  return (
    <div className="scanner-wrapper">
      <div className="scanner-card">
        <h1 className="scanner-title">Scan QR Code</h1>

        <div id="reader" className="scanner-box"></div>

        {scanResult && (
          <div className="scanner-result">
            <h3>Scanned URL:</h3>
            <p>{scanResult}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default QRScanner;
