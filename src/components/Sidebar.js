import React from "react";
import { Link } from "react-router-dom";

export default function Sidebar({ role }) {
  return (
    <aside className="sidebar">
      <div style={{ fontWeight: 800, color: "var(--accent)" }}>Warkop Bersulang</div>
      <nav style={{ marginTop: 12, display: "flex", flexDirection: "column", gap: 8 }}>
        {role === "owner" && <Link to="/owner">Owner Dashboard</Link>}
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/keuangan">Keuangan</Link>
        <Link to="/barang">Barang</Link>
        {role === "owner" && <Link to="/penggajian">Penggajian</Link>}
        {role === "owner" && <Link to="/admin">Admin</Link>}
      </nav>
    </aside>
  );
}
