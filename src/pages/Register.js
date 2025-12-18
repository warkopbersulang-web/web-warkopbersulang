import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppContext } from "../Context/AppContext";

export default function Register() {
  const navigate = useNavigate();
  const { addUser } = useAppContext();

  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submitRegister = async (e) => {
    e.preventDefault();

    if (!name || !role || !email || !password) {
      alert("Semua data wajib diisi");
      return;
    }

    try {
      await addUser({ name, email, password, role });
      alert("Akun berhasil dibuat!");
      navigate("/");
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div
      style={{
        padding: 20,
        maxWidth: 420,
        margin: "0 auto",
        marginTop: 40,
        background: "#fff",
        borderRadius: 16,
        paddingBottom: 30,
        boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          marginBottom: 20,
          color: "var(--wood)",
          fontWeight: 800,
        }}
      >
        Daftar Akun Baru
      </h2>

      <form onSubmit={submitRegister}>
        <label className="small">Nama</label>
        <input
          className="input"
          placeholder="Nama lengkap"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ marginBottom: 14 }}
        />

        <label className="small">Pilih Role</label>
        <select
          className="select"
          value={role}
          onChange={(e) => setRole(e.target.value)}
          style={{ marginBottom: 14 }}
        >
          <option value="">-- Pilih Role --</option>
          <option value="owner">Owner</option>
          <option value="karyawan">Karyawan</option>
        </select>

        <label className="small">Email</label>
        <input
          className="input"
          placeholder="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ marginBottom: 14 }}
        />

        <label className="small">Password</label>
        <input
          className="input"
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ marginBottom: 20 }}
        />

        <button className="btn" style={{ width: "100%" }}>
          Daftar
        </button>
      </form>

      <div style={{ textAlign: "center", marginTop: 12 }}>
        <button
          className="btn secondary"
          style={{ width: "100%" }}
          onClick={() => navigate("/")}
        >
          Kembali ke Login
        </button>
      </div>
    </div>
  );
}
