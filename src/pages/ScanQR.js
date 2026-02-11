import React, { useState } from "react";
import { QrReader } from "react-qr-reader"; // ✅ named import
import ViewProfile from "./ViewProfile";

function ScanQR() {
  const [data, setData] = useState(null);

  const handleScan = (scannedData) => {
    if (scannedData) setData(scannedData);
  };

  const handleError = (err) => {
    console.error(err);
  };

  return (
    <div>
      {!data && (
        <QrReader
          delay={300}
          onResult={(result, error) => {
            if (!!result) handleScan(result?.text);
            if (!!error) handleError(error);
          }}
          style={{ width: "100%" }}
        />
      )}
      {data && <ViewProfile scannedData={data} />}
    </div>
  );
}

export default ScanQR;
