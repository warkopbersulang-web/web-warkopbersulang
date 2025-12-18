// src/pages/FoodReport.js
import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { useAppContext } from "../Context/AppContext";

export default function FoodReport() {
  const { addFoodReport, foodReports } = useAppContext();

  const email = localStorage.getItem("email");
  const name = localStorage.getItem("name");
  const role = localStorage.getItem("role");

  const [tanggal, setTanggal] = useState(
    new Date().toISOString().slice(0, 10)
  );
  const [keterangan, setKeterangan] = useState("");
  const [photoData, setPhotoData] = useState(null);

  const [filter, setFilter] = useState({
    from: "",
    to: "",
  });

  // ==== HANDLE FOTO ====
  const handlePhoto = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => setPhotoData(reader.result);
    reader.readAsDataURL(file);
  };

  // ==== SUBMIT LAPORAN ====
  const submitReport = async (e) => {
    e.preventDefault();
    if (!keterangan) return alert("Keterangan wajib diisi!");

    await addFoodReport({
      tanggal,
      keterangan,
      photoURL: photoData,
      createdByEmail: email,
      createdByName: name,
      createdAt: new Date().toISOString(),
    });

    alert("Laporan berhasil dikirim!");
    setKeterangan("");
    setPhotoData(null);
  };

  // ==== FILTER DATA ====
  const visible = foodReports
    .filter((f) => {
      if (role === "karyawan") return f.createdByEmail === email;
      return true;
    })
    .filter((f) => {
      if (filter.from && f.tanggal < filter.from) return false;
      if (filter.to && f.tanggal > filter.to) return false;
      return true;
    });

  return (
    <>
      <Navbar />

      <div className="container" style={{ padding: 20 }}>
        <h2>Laporan Makanan</h2>

        {/* === FORM UNTUK KARYAWAN === */}
        {role === "karyawan" && (
          <div className="card" style={{ marginBottom: 15 }}>
            <h4>Buat Laporan Baru</h4>
            <form onSubmit={submitReport}>
              <label>Tanggal</label>
              <input
                type="date"
                className="input"
                value={tanggal}
                onChange={(e) => setTanggal(e.target.value)}
              />

              <label>Keterangan</label>
              <input
                className="input"
                value={keterangan}
                onChange={(e) => setKeterangan(e.target.value)}
              />

              <label>Foto</label>
              <input
                type="file"
                accept="image/*"
                capture="camera"
                onChange={handlePhoto}
              />

              {photoData && (
                <img
                  src={photoData}
                  alt="Preview"
                  style={{
                    width: 160,
                    marginTop: 8,
                    borderRadius: 8,
                  }}
                />
              )}

              <button
                className="btn"
                type="submit"
                style={{ width: "100%", marginTop: 12 }}
              >
                Kirim Laporan
              </button>
            </form>
          </div>
        )}

        {/* === FILTER LAPORAN === */}
        <div className="card" style={{ marginBottom: 15 }}>
          <h4>Filter Laporan</h4>
          <div style={{ display: "flex", gap: 8 }}>
            <input
              type="date"
              className="input"
              value={filter.from}
              onChange={(e) =>
                setFilter({ ...filter, from: e.target.value })
              }
            />
            <input
              type="date"
              className="input"
              value={filter.to}
              onChange={(e) =>
                setFilter({ ...filter, to: e.target.value })
              }
            />
          </div>
        </div>

        {/* === LIST LAPORAN === */}
        <div className="card">
          <h4>Daftar Laporan</h4>

          {visible.length === 0 ? (
            <div className="small">Belum ada laporan</div>
          ) : (
            visible.map((r) => (
              <div key={r.id} className="list-item">
                <div className="left">
                  <b>{r.keterangan}</b>
                  <div className="small">
                    {r.tanggal} — {r.createdByName}
                  </div>
                </div>

                <div className="right">
                  {r.photoURL ? (
                    <img
                      src={r.photoURL}
                      alt=""
                      style={{
                        width: 80,
                        height: 60,
                        objectFit: "cover",
                        borderRadius: 8,
                      }}
                    />
                  ) : (
                    "-"
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
}
