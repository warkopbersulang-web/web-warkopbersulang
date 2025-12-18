// src/pages/Keuangan.js
import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Modal from "../components/Modal";
import { useAppContext } from "../Context/AppContext";

export default function Keuangan() {
  const { keuangan, addKeuangan, penggajian, addPenggajian } = useAppContext();

  // ==========================
  // FORM PENERIMAAN / PENGELUARAN
  // ==========================
  const [kind, setKind] = useState("penerimaan");
  const [tanggal, setTanggal] = useState(new Date().toISOString().slice(0, 10));
  const [keterangan, setKeterangan] = useState("");
  const [jumlah, setJumlah] = useState("");
  const [metode, setMetode] = useState("Cash");

  // ==========================
  // FILTER & MODAL
  // ==========================
  const [openList, setOpenList] = useState(null);
  const [filterMonth, setFilterMonth] = useState(new Date().getMonth() + 1);
  const [filterYear, setFilterYear] = useState(new Date().getFullYear());
  const [filterMethod, setFilterMethod] = useState("");

  // ==========================
  // SUBMIT DATA KEUANGAN
  // ==========================
  const submit = async (e) => {
    e.preventDefault();
    if (!keterangan || !jumlah) return alert("Lengkapi keterangan & jumlah!");

    await addKeuangan({
      kind,
      tanggal,
      keterangan,
      jumlah: Number(jumlah),
      metode,
      createdBy: localStorage.getItem("email"),
    });

    setKeterangan("");
    setJumlah("");
  };

  // ==========================
  // PEMISAH DATA
  // ==========================
  const penerimaan = keuangan.filter((k) => k.kind === "penerimaan");
  const pengeluaran = keuangan.filter((k) => k.kind === "pengeluaran");

  const sum = (arr) => arr.reduce((s, x) => s + Number(x.jumlah || 0), 0);

  const totalPenerimaan = sum(penerimaan);
  const totalPengeluaran = sum(pengeluaran);
  const totalPenggajian = sum(penggajian);

  // ==========================
  // FILTER DATA
  // ==========================
  const filtered = (list) =>
    list.filter((item) => {
      const d = new Date(item.tanggal || item.createdAt);
      if (isNaN(d)) return false;

      const m = d.getMonth() + 1;
      const y = d.getFullYear();

      const monthOK = filterMonth === 0 || m === Number(filterMonth);
      const yearOK = filterYear === 0 || y === Number(filterYear);
      const methodOK = filterMethod === "" || item.metode === filterMethod;

      return monthOK && yearOK && methodOK;
    });

  const penerimaanMonth = filtered(penerimaan);
  const pengeluaranMonth = filtered(pengeluaran);
  const penggajianMonth = filtered(penggajian);

  // ==========================
  // PENGGAJIAN INPUT
  // ==========================
  const [gajiTanggal, setGajiTanggal] = useState(
    new Date().toISOString().slice(0, 10)
  );
  const [gajiNama, setGajiNama] = useState("");
  const [gajiJumlah, setGajiJumlah] = useState("");
  const [gajiKet, setGajiKet] = useState("");

  // ==========================
  // CETAK SLIP GAJI
  // ==========================
  const printSlip = (data) => {
    const slip = window.open("", "PRINT", "width=700,height=900");

    slip.document.write(`
      <html>
      <head>
        <title>Slip Gaji - ${data.namaKaryawan}</title>
        <style>
          body { font-family: Arial; padding: 20px; }
          .box { border: 1px solid #aaa; padding: 20px; border-radius: 10px; }
          .row { margin-bottom: 10px; }
          .label { font-weight: bold; }
          h2 { text-align:center; }
        </style>
      </head>
      <body>
      <h2>Slip Gaji Karyawan</h2>
      <div class="box">
        <div class="row"><span class="label">Nama:</span> ${data.namaKaryawan}</div>
        <div class="row"><span class="label">Tanggal:</span> ${data.tanggal}</div>
        <div class="row"><span class="label">Keterangan:</span> ${data.keterangan || "-"}</div>
        <div class="row"><span class="label">Jumlah Gaji:</span> Rp ${Number(
          data.jumlah
        ).toLocaleString()}</div>
      </div>
      </body>
      </html>
    `);

    slip.document.close();
    slip.focus();
    slip.print();
  };

  return (
    <>
      <Navbar />

      <div className="container" style={{ padding: 18 }}>
        {/* =======================================
            HEADER BUTTON
        ======================================== */}
        <div className="header-card" style={{ marginBottom: 12 }}>
          <div>
            <div className="h1">Keuangan</div>
            <div className="small">Kelola keuangan & penggajian</div>
          </div>

          <div style={{ display: "flex", gap: 8 }}>
            <button className="btn" onClick={() => setOpenList("penerimaan")}>
              Daftar Penerimaan
            </button>
            <button className="btn" onClick={() => setOpenList("pengeluaran")}>
              Daftar Pengeluaran
            </button>
            <button className="btn" onClick={() => setOpenList("penggajian")}>
              Daftar Penggajian
            </button>
          </div>
        </div>

        {/* =======================================
            SUMMARY
        ======================================== */}
        <div className="summary-grid" style={{ marginBottom: 12 }}>
          <div className="summary-card">
            <div className="label">Total Penerimaan</div>
            <div className="value">Rp {totalPenerimaan.toLocaleString()}</div>
          </div>
          <div className="summary-card">
            <div className="label">Total Pengeluaran</div>
            <div className="value">Rp {totalPengeluaran.toLocaleString()}</div>
          </div>
          <div className="summary-card">
            <div className="label">Total Penggajian</div>
            <div className="value">Rp {totalPenggajian.toLocaleString()}</div>
          </div>
          <div className="summary-card">
            <div className="label">Saldo</div>
            <div className="value">
              Rp{" "}
              {(
                totalPenerimaan -
                totalPengeluaran -
                totalPenggajian
              ).toLocaleString()}
            </div>
          </div>
        </div>

        {/* =======================================
            FORM INPUT KEUANGAN
        ======================================== */}
        <div className="form-card">
          <h3>Tambah Penerimaan / Pengeluaran</h3>

          <form onSubmit={submit}>
            <div className="form-row">
              <div style={{ flex: 1 }}>
                <label>Jenis</label>
                <select
                  className="select"
                  value={kind}
                  onChange={(e) => setKind(e.target.value)}
                >
                  <option value="penerimaan">Penerimaan</option>
                  <option value="pengeluaran">Pengeluaran</option>
                </select>
              </div>

              <div style={{ width: 150 }}>
                <label>Tanggal</label>
                <input
                  className="input"
                  type="date"
                  value={tanggal}
                  onChange={(e) => setTanggal(e.target.value)}
                />
              </div>

              <div style={{ flex: 1 }}>
                <label>Keterangan</label>
                <input
                  className="input"
                  value={keterangan}
                  onChange={(e) => setKeterangan(e.target.value)}
                />
              </div>

              <div style={{ width: 130 }}>
                <label>Jumlah</label>
                <input
                  className="input"
                  type="number"
                  value={jumlah}
                  onChange={(e) => setJumlah(e.target.value)}
                />
              </div>
            </div>

            <div className="form-row" style={{ marginTop: 12 }}>
              <div style={{ flex: 1 }}>
                <label>Metode</label>
                <select
                  className="select"
                  value={metode}
                  onChange={(e) => setMetode(e.target.value)}
                >
                  <option>Cash</option>
                  <option>QRIS</option>
                  <option>Gopay</option>
                  <option>Ovo</option>
                  <option>Shopee</option>
                </select>
              </div>

              <button className="btn">Simpan</button>
            </div>
          </form>
        </div>

        {/* =======================================
            FILTER
        ======================================== */}
        <div style={{ display: "flex", gap: 12, marginTop: 12 }}>
          <select
            className="select"
            value={filterMonth}
            onChange={(e) => setFilterMonth(Number(e.target.value))}
          >
            <option value={0}>Semua Bulan</option>
            {[...Array(12).keys()].map((i) => (
              <option key={i + 1} value={i + 1}>
                Bulan {i + 1}
              </option>
            ))}
          </select>

          <select
            className="select"
            value={filterYear}
            onChange={(e) => setFilterYear(Number(e.target.value))}
          >
            {[...Array(5).keys()].map((i) => {
              const y = new Date().getFullYear() - i;
              return (
                <option key={y} value={y}>
                  {y}
                </option>
              );
            })}
          </select>

          <select
            className="select"
            value={filterMethod}
            onChange={(e) => setFilterMethod(e.target.value)}
          >
            <option value="">Semua Metode</option>
            <option value="Cash">Cash</option>
            <option value="QRIS">QRIS</option>
            <option value="Gopay">Gopay</option>
            <option value="Ovo">Ovo</option>
            <option value="Shopee">Shopee</option>
          </select>
        </div>

        {/* =======================================
            LIST PENERIMAAN & PENGELUARAN
        ======================================== */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 12 }}>
          <div className="card">
            <h4>Penerimaan (Filter)</h4>
            {penerimaanMonth.length === 0 ? (
              <div className="small">Tidak ada data</div>
            ) : (
              penerimaanMonth.map((p) => (
                <div key={p.id} className="list-item">
                  <div className="left">
                    <b>{p.keterangan}</b>
                    <div className="small">{p.tanggal}</div>
                    <div className="small">Metode: {p.metode}</div>
                  </div>
                  <div className="right">Rp {p.jumlah.toLocaleString()}</div>
                </div>
              ))
            )}
          </div>

          <div className="card">
            <h4>Pengeluaran (Filter)</h4>
            {pengeluaranMonth.length === 0 ? (
              <div className="small">Tidak ada data</div>
            ) : (
              pengeluaranMonth.map((p) => (
                <div key={p.id} className="list-item">
                  <div className="left">
                    <b>{p.keterangan}</b>
                    <div className="small">{p.tanggal}</div>
                    <div className="small">Metode: {p.metode}</div>
                  </div>
                  <div className="right">Rp {p.jumlah.toLocaleString()}</div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* =======================================
            MODAL PENERIMAAN
        ======================================== */}
        <Modal
          title="Daftar Penerimaan"
          open={openList === "penerimaan"}
          onClose={() => setOpenList(null)}
        >
          {penerimaanMonth.length === 0 ? (
            <div className="small">Tidak ada data</div>
          ) : (
            penerimaanMonth.map((p) => (
              <div key={p.id} className="list-item">
                <div className="left">
                  <b>{p.keterangan}</b>
                  <div className="small">{p.tanggal}</div>
                  <div className="small">Metode: {p.metode}</div>
                </div>
                <div className="right">Rp {p.jumlah.toLocaleString()}</div>
              </div>
            ))
          )}
        </Modal>

        {/* =======================================
            MODAL PENGELUARAN
        ======================================== */}
        <Modal
          title="Daftar Pengeluaran"
          open={openList === "pengeluaran"}
          onClose={() => setOpenList(null)}
        >
          {pengeluaranMonth.length === 0 ? (
            <div className="small">Tidak ada data</div>
          ) : (
            pengeluaranMonth.map((p) => (
              <div key={p.id} className="list-item">
                <div className="left">
                  <b>{p.keterangan}</b>
                  <div className="small">{p.tanggal}</div>
                  <div className="small">Metode: {p.metode}</div>
                </div>
                <div className="right">Rp {p.jumlah.toLocaleString()}</div>
              </div>
            ))
          )}
        </Modal>

        {/* =======================================
            MODAL PENGGAJIAN
        ======================================== */}
        <Modal
          title="Daftar Penggajian"
          open={openList === "penggajian"}
          onClose={() => setOpenList(null)}
        >
          {penggajianMonth.length === 0 ? (
            <div className="small">Belum ada data penggajian</div>
          ) : (
            penggajianMonth.map((p) => (
              <div key={p.id} className="list-item">
                <div className="left">
                  <b>{p.namaKaryawan}</b>
                  <div className="small">{p.tanggal}</div>
                  <div className="small">{p.keterangan}</div>
                </div>

                <div className="right">
                  <div>Rp {p.jumlah.toLocaleString()}</div>

                  <button
                    className="btn"
                    style={{ marginTop: 6 }}
                    onClick={() => printSlip(p)}
                  >
                    Cetak Slip
                  </button>
                </div>
              </div>
            ))
          )}
        </Modal>

        {/* =======================================
            INPUT PENGGAJIAN
        ======================================== */}
        <div className="card" style={{ marginTop: 20 }}>
          <h3>Input Penggajian</h3>

          <div className="form-row">
            <div style={{ flex: 1 }}>
              <label>Tanggal</label>
              <input
                type="date"
                className="input"
                value={gajiTanggal}
                onChange={(e) => setGajiTanggal(e.target.value)}
              />
            </div>
          </div>

          <div className="form-row">
            <div style={{ flex: 1 }}>
              <label>Nama Karyawan</label>
              <input
                className="input"
                placeholder="Masukkan nama karyawan"
                value={gajiNama}
                onChange={(e) => setGajiNama(e.target.value)}
              />
            </div>
          </div>

          <div className="form-row">
            <div style={{ flex: 1 }}>
              <label>Jumlah</label>
              <input
                type="number"
                className="input"
                placeholder="Rp"
                value={gajiJumlah}
                onChange={(e) => setGajiJumlah(e.target.value)}
              />
            </div>
          </div>

          <div className="form-row">
            <div style={{ flex: 1 }}>
              <label>Keterangan</label>
              <input
                className="input"
                placeholder="Opsional (misal: gaji November)"
                value={gajiKet}
                onChange={(e) => setGajiKet(e.target.value)}
              />
            </div>
          </div>

          <button
            className="btn"
            style={{ width: "100%", marginTop: 10 }}
            onClick={() => {
              if (!gajiNama || !gajiJumlah)
                return alert("Nama & jumlah wajib diisi!");

              addPenggajian({
                tanggal: gajiTanggal,
                namaKaryawan: gajiNama,
                jumlah: Number(gajiJumlah),
                keterangan: gajiKet,
              });

              setGajiNama("");
              setGajiJumlah("");
              setGajiKet("");

              alert("Penggajian berhasil ditambahkan!");
            }}
          >
            Simpan
          </button>

          <hr style={{ margin: "20px 0" }} />

          <h4>Riwayat Penggajian (Filter)</h4>
          {penggajianMonth.length === 0 ? (
            <div className="small">Tidak ada data</div>
          ) : (
            penggajianMonth.map((p) => (
              <div key={p.id} className="list-item">
                <div className="left">
                  <b>{p.namaKaryawan}</b>
                  <div className="small">{p.tanggal}</div>
                  <div className="small">{p.keterangan}</div>
                </div>
                <div className="right">Rp {p.jumlah.toLocaleString()}</div>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
}
