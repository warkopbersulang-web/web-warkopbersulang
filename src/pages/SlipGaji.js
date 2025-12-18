// ==============================
// Halaman Slip Gaji (Print View)
// ==============================

import React from "react";
import { useParams } from "react-router-dom";
import { useAppContext } from "../Context/AppContext";

export default function SlipGaji() {
  const { id } = useParams();
  const { penggajian } = useAppContext();

  const data = penggajian.find((p) => p.id === id);

  if (!data)
    return (
      <div style={{ padding: 30 }}>
        <h2>Slip tidak ditemukan</h2>
      </div>
    );

  return (
    <div
      style={{
        maxWidth: 580,
        margin: "40px auto",
        padding: 25,
        border: "2px solid #b48b57",
        borderRadius: 12,
        background: "#fffdf8",
        fontFamily: "serif",
      }}
    >
      <h2 style={{ textAlign: "center", color: "#6B4423", marginBottom: 4 }}>
        Warkop Bersulang
      </h2>
      <div style={{ textAlign: "center", fontSize: 13, color: "#8a6b48" }}>
        Cozy Coffee • Slip Penggajian Karyawan
      </div>

      <hr style={{ margin: "18px 0", borderColor: "#d3b38c" }} />

      <div style={{ fontSize: 16, marginBottom: 12 }}>
        <b>Nama Karyawan:</b> {data.namaKaryawan}
      </div>

      <div style={{ fontSize: 16, marginBottom: 12 }}>
        <b>Tanggal:</b> {data.tanggal}
      </div>

      {data.keterangan && (
        <div style={{ fontSize: 16, marginBottom: 12 }}>
          <b>Keterangan:</b> {data.keterangan}
        </div>
      )}

      <div
        style={{
          marginTop: 20,
          padding: 15,
          borderRadius: 10,
          background: "#f9f3ea",
          border: "1px dashed #c7a274",
          fontSize: 18,
          textAlign: "center",
        }}
      >
        <b>Total Gaji:</b>
        <div style={{ fontSize: 28, marginTop: 8, color: "#6B4423" }}>
          Rp {data.jumlah.toLocaleString()}
        </div>
      </div>

      <div
        style={{
          marginTop: 40,
          textAlign: "center",
          fontSize: 14,
          color: "#7b5a33",
        }}
      >
        Slip ini diterbitkan otomatis oleh sistem Warkop Bersulang.
      </div>

      <div style={{ textAlign: "center", marginTop: 25 }}>
        <button
          onClick={() => window.print()}
          style={{
            padding: "10px 20px",
            background: "#6B4423",
            borderRadius: 8,
            border: "none",
            color: "white",
            cursor: "pointer",
          }}
        >
          Print Slip
        </button>
      </div>
    </div>
  );
}
