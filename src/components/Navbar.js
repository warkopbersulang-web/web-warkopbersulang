// src/components/Navbar.js
import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const role = localStorage.getItem("role");
  const name = localStorage.getItem("name") || "User";

  const logout = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  return (
    <div className="nav">
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        {/* BRAND */}
        <div
          className="brand"
          style={{ display: "flex", alignItems: "center", gap: 10 }}
        >
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: 8,
              background: "#3E2B24",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#F8EEDC",
              fontWeight: 800,
            }}
          >
            ☕
          </div>

          <div style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
            <div style={{ fontWeight: 800 }}>Warkop Bersulang</div>
            <div style={{ fontSize: 12, color: "rgba(255,235,210,0.9)" }}>
              Cozy Coffee
            </div>
          </div>
        </div>

        {/* LINKS */}
        <div className="links" style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <Link to={role === "owner" ? "/owner" : "/dashboard"}>Dashboard</Link>
          <Link to="/barang">Barang</Link>
          <Link to="/keuangan">Keuangan</Link>
          <Link to="/absensi">Absensi</Link>
          <Link to="/laporan-makanan">Laporan Makanan</Link>
        </div>
      </div>

      {/* USER */}
      <div className="actions" style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ color: "#FFEBD1", fontWeight: 700 }}>{name}</div>
        <button className="btn secondary" onClick={logout}>
          Logout
        </button>
      </div>
    </div>
  );
}
