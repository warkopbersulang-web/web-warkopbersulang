// ================================
// ABSENSI – FIXED FINAL (MASUK & PULANG MUNCUL)
// ================================
import React, { useState } from "react";
import Navbar from "../components/Navbar";
import { useAppContext } from "../Context/AppContext";

export default function Absensi() {
  const { addAbsensi, absensi, getAbsensiByUser } = useAppContext();

  const email = localStorage.getItem("email");
  const name = localStorage.getItem("name");
  const role = localStorage.getItem("role");

  // FOTO & GPS
  const [photoData, setPhotoData] = useState(null);
  const [latlng, setLatlng] = useState({ lat: null, lng: null });

  const handlePhoto = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setPhotoData(reader.result);
    reader.readAsDataURL(file);
  };

  const getLocation = () => {
    if (!navigator.geolocation) {
      alert("GPS tidak tersedia");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLatlng({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        });
      },
      () => alert("Gagal mengambil lokasi")
    );
  };

  // PROSES ABSENSI
  const doAbsensi = async (type) => {
    if (!photoData) return alert("Foto wajib diambil");
    if (!latlng.lat || !latlng.lng) return alert("Ambil lokasi GPS dulu");

    await addAbsensi({
      type,
      userEmail: email,
      userName: name,
      photoURL: photoData,
      lat: latlng.lat,
      lng: latlng.lng,
    });

    alert(`Absensi ${type} berhasil`);
    setPhotoData(null);
  };

  // RIWAYAT
  const history =
    role === "karyawan" ? getAbsensiByUser(email) : absensi;

  return (
    <>
      <Navbar />

      <div className="container" style={{ padding: 20 }}>
        <h2>Absensi</h2>

        {/* ================= KARYAWAN ================= */}
        {role === "karyawan" && (
          <>
            <div className="card">
              <h3>Absen</h3>

              <label>Foto Wajib (Selfie)</label>
              <input
                type="file"
                accept="image/*"
                capture="camera"
                onChange={handlePhoto}
              />

              {photoData && (
                <img
                  src={photoData}
                  alt="preview"
                  style={{
                    marginTop: 10,
                    width: 220,
                    borderRadius: 10,
                  }}
                />
              )}

              <div style={{ marginTop: 16 }}>
                <label>Lokasi GPS</label><br />
                <button className="btn" onClick={getLocation}>
                  Ambil Lokasi
                </button>

                <div className="small" style={{ marginTop: 6 }}>
                  {latlng.lat
                    ? `Lat: ${latlng.lat.toFixed(5)}, Lng: ${latlng.lng.toFixed(5)}`
                    : "Belum ambil lokasi"}
                </div>
              </div>

              {/* 🔥 FIX UTAMA: BUTTON MASUK & PULANG */}
              <div style={{ display: "flex", gap: 12, marginTop: 20 }}>
                <button
                  className="btn"
                  onClick={() => doAbsensi("masuk")}
                >
                  Absen Masuk
                </button>

                {/* ⬇️ TOMBOL PULANG SEKARANG JELAS KELIHATAN */}
                <button
                  className="btn"
                  style={{ background: "#6b4423", color: "#fff" }}
                  onClick={() => doAbsensi("pulang")}
                >
                  Absen Pulang
                </button>
              </div>

              <div className="small" style={{ marginTop: 8 }}>
                Radius maksimal: 50 meter
              </div>
            </div>

            {/* RIWAYAT */}
            <div className="card" style={{ marginTop: 20 }}>
              <h3>Riwayat Absensi Anda</h3>

              {history.length === 0 ? (
                <div className="small">Belum ada riwayat</div>
              ) : (
                history.map((a) => (
                  <div key={a.id} className="list-item">
                    <div className="left">
                      <b>{a.type.toUpperCase()}</b>
                      <div className="small">
                        {new Date(a.createdAt).toLocaleString()}
                      </div>
                    </div>

                    {a.photoURL && (
                      <img
                        src={a.photoURL}
                        alt=""
                        style={{
                          width: 70,
                          height: 60,
                          objectFit: "cover",
                          borderRadius: 8,
                        }}
                      />
                    )}
                  </div>
                ))
              )}
            </div>
          </>
        )}

        {/* ================= OWNER ================= */}
        {role === "owner" && (
          <div className="card">
            <h3>Rekap Absensi Karyawan</h3>

            {history.length === 0 ? (
              <div className="small">Belum ada absensi</div>
            ) : (
              history.map((a) => (
                <div key={a.id} className="list-item">
                  <div className="left">
                    <b>{a.userName} — {a.type}</b>
                    <div className="small">
                      {new Date(a.createdAt).toLocaleString()}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </>
  );
}
