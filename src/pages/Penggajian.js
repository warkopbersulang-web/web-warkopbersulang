// ================================
//  Halaman Penggajian (Owner Only)
// ================================
import React, { useState } from "react";
import Navbar from "../components/Navbar";
import { useAppContext } from "../Context/AppContext";

export default function Penggajian() {
  const { penggajian, addPenggajian } = useAppContext();

  const [tanggal, setTanggal] = useState(new Date().toISOString().slice(0,10));
  const [nama, setNama] = useState("");
  const [jumlah, setJumlah] = useState("");
  const [keterangan, setKeterangan] = useState("");

  const [filterMonth, setFilterMonth] = useState(new Date().getMonth() + 1);
  const [filterYear, setFilterYear] = useState(new Date().getFullYear());

  const submit = () => {
    if (!nama || !jumlah) return alert("Nama & jumlah wajib diisi!");

    addPenggajian({
      tanggal,
      namaKaryawan: nama,
      jumlah: Number(jumlah),
      keterangan,
    });

    setNama("");
    setJumlah("");
    setKeterangan("");

    alert("Penggajian berhasil ditambahkan!");
  };

  // FILTER DATA
  const filtered = penggajian.filter((p) => {
    const d = new Date(p.tanggal);
    const m = d.getMonth() + 1;
    const y = d.getFullYear();
    return m === filterMonth && y === filterYear;
  });

  const total = filtered.reduce((s, x) => s + x.jumlah, 0);

  return (
    <>
      <Navbar />

      <div className="container" style={{ padding: 20 }}>
        <h2>Penggajian Karyawan</h2>
        <p className="small">Kelola dan lihat riwayat penggajian Warkop Bersulang</p>

        {/* ======================
            FORM PENGGAJIAN
        ====================== */}
        <div className="card" style={{ marginTop: 20 }}>
          <h3>Tambah Penggajian</h3>

          <label>Tanggal</label>
          <input
            type="date"
            className="input"
            value={tanggal}
            onChange={(e) => setTanggal(e.target.value)}
          />

          <label>Nama Karyawan</label>
          <input
            className="input"
            value={nama}
            onChange={(e) => setNama(e.target.value)}
            placeholder="Contoh: Roni, Gita"
          />

          <label>Jumlah</label>
          <input
            type="number"
            className="input"
            value={jumlah}
            onChange={(e) => setJumlah(e.target.value)}
          />

          <label>Keterangan</label>
          <input
            className="input"
            value={keterangan}
            onChange={(e) => setKeterangan(e.target.value)}
            placeholder="Opsional (misal: gaji bulan November)"
          />

          <button className="btn" style={{ marginTop: 10 }} onClick={submit}>
            Simpan Penggajian
          </button>
        </div>

        {/* ======================
            FILTER
        ====================== */}
        <div className="card" style={{ marginTop: 20 }}>
          <h3>Filter Penggajian</h3>

          <div style={{ display: "flex", gap: 12 }}>
            <select
              className="select"
              value={filterMonth}
              onChange={(e) => setFilterMonth(Number(e.target.value))}
            >
              {Array.from({ length: 12 }, (_, i) => i + 1).map((m) => (
                <option key={m} value={m}>Bulan {m}</option>
              ))}
            </select>

            <select
              className="select"
              value={filterYear}
              onChange={(e) => setFilterYear(Number(e.target.value))}
            >
              {Array.from({ length: 5 }, (_, i) => new Date().getFullYear() - i).map((y) => (
                <option key={y} value={y}>{y}</option>
              ))}
            </select>
          </div>
        </div>

        {/* ======================
            TOTAL
        ====================== */}
        <div className="card" style={{ marginTop: 20 }}>
          <h3>Total Penggajian Bulan Ini</h3>
          <h2>Rp {total.toLocaleString()}</h2>
        </div>

        {/* ======================
            TABEL RIWAYAT
        ====================== */}
        <div className="card" style={{ marginTop: 20 }}>
          <h3>Riwayat Penggajian</h3>

          {filtered.length === 0 ? (
            <p className="small">Belum ada data penggajian</p>
          ) : (
            filtered.map((p) => (
              <div className="list-item" key={p.id}>
                <div className="left">
                  <b>{p.namaKaryawan}</b>
                  <div className="small">{p.tanggal}</div>
                  <div className="small">{p.keterangan}</div>
                </div>

                <div className="right">
                  Rp {p.jumlah.toLocaleString()}
                  <br />
                  {/* TOMBOL CETAK SLIP */}
                  <button
                    className="btn-gold"
                    style={{ marginTop: 4, padding: "4px 8px" }}
                    onClick={() => window.open(`/slip/${p.id}`, "_blank")}
                  >
                    Cetak Slip
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
}
