// src/components/Modal.js
import React from "react";

export default function Modal({ title, open, onClose, children }) {
  if (!open) return null;
  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(10,10,10,0.45)",
      display: "flex", alignItems: "center", justifyContent: "center", zIndex: 9999
    }}>
      <div style={{
        width: "92%", maxWidth: 900, background: "#fff", borderRadius: 14, padding: 18,
        boxShadow: "0 18px 40px rgba(0,0,0,0.25)"
      }}>
        <div style={{display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:12}}>
          <h3 style={{margin:0}}>{title}</h3>
          <div>
            <button onClick={onClose} style={{
              padding:"6px 10px", borderRadius:10, border:"none", background:"#C8A15A", color:"#2b1f15", fontWeight:700
            }}>Tutup</button>
          </div>
        </div>

        <div style={{maxHeight: "60vh", overflow: "auto"}}>
          {children}
        </div>
      </div>
    </div>
  );
}
