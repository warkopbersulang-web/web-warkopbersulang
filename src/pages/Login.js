// src/pages/Login.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppContext } from "../Context/AppContext";
import LogoWarkop from "../assets/logo.png";

export default function Login() {
  const { loginUser, setCurrentUser, users } = useAppContext(); 
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");

  const doLogin = (e) => {
    e.preventDefault();

    // === DEBUG (pasti muncul saat reload halaman login)
    console.log("USERS in localStorage:", users);

    if (!email || !password || !role) {
      alert("Lengkapi semua data login!");
      return;
    }

    const user = loginUser({ email, password, role });

    if (!user) {
      alert("Email / Password / Role salah atau belum terdaftar!");
      return;
    }

    // simpan user ke global + localStorage
    setCurrentUser(user);
    localStorage.setItem("email", user.email);
    localStorage.setItem("name", user.name);
    localStorage.setItem("role", user.role);

    // redirect berdasarkan role
    if (user.role === "owner") navigate("/owner");
    else navigate("/dashboard");
  };

console.log("LOCAL USERS:", users);


  return (
    <div style={styles.container}>
      <div style={styles.card}>
        {/* LOGO */}
        <div style={{ textAlign: "center", marginBottom: 24 }}>
          <img
            src={LogoWarkop}
            alt="Logo Warkop Bersulang"
            style={{
              width: 120,
              height: 120,
              objectFit: "contain",
              display: "block",
              margin: "0 auto 10px auto",
            }}
            draggable={false}
          />

          <h2 style={styles.title}>Selamat Datang di Warkop Bersulang</h2>
          <p style={styles.subtitle}>Silakan login untuk melanjutkan</p>
        </div>

        {/* FORM */}
        <form onSubmit={doLogin}>
          <label style={styles.label}>Pilih Role</label>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            style={styles.input}
          >
            <option value="">-- Pilih Role --</option>
            <option value="owner">Owner</option>
            <option value="karyawan">Karyawan</option>
          </select>

          <label style={styles.label}>Email</label>
          <input
            type="email"
            placeholder="Masukkan email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={styles.input}
          />

          <label style={styles.label}>Password</label>
          <input
            type="password"
            placeholder="Masukkan password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={styles.input}
          />

          <button type="submit" style={styles.buttonLogin}>
            Login
          </button>
        </form>

        <div style={{ textAlign: "center", marginTop: 18 }}>
          <div style={styles.small}>Belum punya akun?</div>

          <button
            onClick={() => navigate("/register")}
            style={styles.buttonRegister}
          >
            Daftar Sekarang
          </button>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------
   STYLING
------------------------------------ */
const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
    background: "linear-gradient(135deg,#F5EDE3,#FFF8F1,#F5EDE3)",
  },

  card: {
    width: "100%",
    maxWidth: 430,
    background: "rgba(255,255,255,0.87)",
    padding: 32,
    borderRadius: 22,
    backdropFilter: "blur(10px)",
    boxShadow: "0 16px 45px rgba(0,0,0,0.18)",
    border: "1px solid rgba(212,168,87,0.25)",
    display: "flex",
    flexDirection: "column",
  },

  title: {
    marginTop: 10,
    marginBottom: 4,
    fontWeight: 800,
    color: "#3B2F2F",
    fontSize: 22,
  },

  subtitle: {
    fontSize: 14,
    color: "#6B4423",
  },

  label: {
    fontSize: 14,
    fontWeight: 600,
    marginBottom: 6,
    color: "#3B2F2F",
  },

  input: {
    width: "100%",
    padding: "12px 14px",
    borderRadius: 12,
    border: "1.5px solid rgba(107,68,35,0.35)",
    marginBottom: 16,
    background: "#FFFDF9",
    fontSize: 15,
    outline: "none",
  },

  buttonLogin: {
    width: "100%",
    padding: 12,
    marginTop: 6,
    borderRadius: 12,
    background: "linear-gradient(135deg,#6B4423,#3B2F2F)",
    color: "white",
    border: "none",
    fontWeight: 600,
    letterSpacing: "0.5px",
    boxShadow: "0 4px 12px rgba(107,68,35,0.35)",
    cursor: "pointer",
    fontSize: 15,
  },

  buttonRegister: {
    width: "100%",
    padding: "12px",
    marginTop: 10,
    borderRadius: 12,
    background: "transparent",
    border: "1.5px solid #6B4423",
    color: "#6B4423",
    fontWeight: 600,
    cursor: "pointer",
  },

  small: {
    fontSize: 13,
    color: "#6B4423",
  },
};

