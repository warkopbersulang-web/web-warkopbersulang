import React, { useRef, useEffect, useState } from "react";

/**
 * Simple camera capture component.
 * Props:
 *  - onCapture(dataUrl)
 */
export default function CameraCapture({ onCapture }) {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [stream, setStream] = useState(null);

  useEffect(() => {
    return () => {
      if (stream) {
        stream.getTracks().forEach(t => t.stop());
      }
    };
  }, [stream]);

  const start = async () => {
    try {
      const s = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" } });
      videoRef.current.srcObject = s;
      setStream(s);
    } catch (err) {
      alert("Tidak bisa mengakses kamera: " + err.message);
    }
  };

  const capture = () => {
    const v = videoRef.current;
    const c = canvasRef.current;
    if (!v || !c) return;
    c.width = v.videoWidth || 640;
    c.height = v.videoHeight || 480;
    const ctx = c.getContext("2d");
    ctx.drawImage(v, 0, 0, c.width, c.height);
    const dataUrl = c.toDataURL("image/jpeg", 0.8);
    if (onCapture) onCapture(dataUrl);
  };

  return (
    <div>
      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
        <button className="btn" onClick={start}>Aktifkan Kamera</button>
        <button className="btn secondary" onClick={capture}>Ambil Foto</button>
      </div>

      <div style={{ marginTop: 8 }}>
        <video ref={videoRef} autoPlay playsInline style={{ width: "320px", borderRadius: 8, background: "#000" }} />
        <canvas ref={canvasRef} style={{ display: "none" }} />
      </div>
    </div>
  );
}
