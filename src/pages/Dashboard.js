import React, { useMemo } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useAppContext } from "../Context/AppContext";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

export default function Dashboard() {
  const { absensi, keuangan } = useAppContext();
  const name = localStorage.getItem("name") || "Karyawan";
  const role = localStorage.getItem("role") || "karyawan";

  const now = new Date();
  const thisMonth = now.getMonth();
  const thisYear = now.getFullYear();

  /* ===============================
     SUMMARY (ABSENSI + KEUANGAN)
  =============================== */
  const summary = useMemo(() => {
    const absThisMonth = absensi.filter(a => {
      if (!a.createdAt) return false;
      const d = new Date(a.createdAt);
      return d.getMonth() === thisMonth && d.getFullYear() === thisYear;
    });

    const masukCount = absThisMonth.filter(a => a.type === "masuk").length;
    const pulangCount = absThisMonth.filter(a => a.type === "pulang").length;
    const hadirDays = new Set(absThisMonth.map(a => a.createdAt?.slice(0, 10))).size;

    const keuThisMonth = keuangan.filter(k => {
      const d = k.tanggal ? new Date(k.tanggal) : new Date(k.createdAt || null);
      return d && d.getMonth() === thisMonth && d.getFullYear() === thisYear;
    });

    const penerimaanSum = keuThisMonth
      .filter(k => k.kind === "penerimaan")
      .reduce((s, x) => s + (Number(x.jumlah) || 0), 0);

    const pengeluaranSum = keuThisMonth
      .filter(k => k.kind === "pengeluaran")
      .reduce((s, x) => s + (Number(x.jumlah) || 0), 0);

    return {
      masukCount,
      pulangCount,
      hadirDays,
      penerimaanSum,
      pengeluaranSum
    };
  }, [absensi, keuangan, thisMonth, thisYear]);

  /* ===============================
     CHART: PENDAPATAN & PENGELUARAN
  =============================== */
  const chartData = useMemo(() => {
    const daysInMonth = new Date(thisYear, thisMonth + 1, 0).getDate();
    const labels = Array.from({ length: daysInMonth }, (_, i) => `${i + 1}`);

    const penerimaan = new Array(daysInMonth).fill(0);
    const pengeluaran = new Array(daysInMonth).fill(0);

    keuangan.forEach(k => {
      const d = k.tanggal ? new Date(k.tanggal) : new Date(k.createdAt || null);
      if (
        d &&
        d.getMonth() === thisMonth &&
        d.getFullYear() === thisYear
      ) {
        const idx = d.getDate() - 1;
        if (k.kind === "penerimaan") penerimaan[idx] += Number(k.jumlah) || 0;
        if (k.kind === "pengeluaran") pengeluaran[idx] += Number(k.jumlah) || 0;
      }
    });

    return {
      labels,
      datasets: [
        {
          label: "Pendapatan",
          data: penerimaan,
          backgroundColor: "#6b4423",
          borderRadius: 6,
          barThickness: 12
        },
        {
          label: "Pengeluaran",
          data: pengeluaran,
          backgroundColor: "#d4a857",
          borderRadius: 6,
          barThickness: 12
        }
      ]
    };
  }, [keuangan, thisMonth, thisYear]);

  return (
    <>
      <Navbar />

      <div className="container">
        {/* HEADER */}
        <div className="header-card">
          <div>
            <div className="h1">Selamat Datang, {name}</div>
            <div className="small">Role: {role}</div>
          </div>

          <Link to="/employee">
            <button className="btn">Buka Absensi</button>
          </Link>
        </div>

        {/* SUMMARY ABSENSI */}
        <div className="summary-grid" style={{ marginTop: 18 }}>
          <div className="summary-card">
            <div className="label">Absen Masuk</div>
            <div className="value">{summary.masukCount}</div>
          </div>
          <div className="summary-card">
            <div className="label">Absen Pulang</div>
            <div className="value">{summary.pulangCount}</div>
          </div>
          <div className="summary-card">
            <div className="label">Hari Hadir</div>
            <div className="value">{summary.hadirDays}</div>
          </div>
        </div>

        {/* CHART */}
        <div className="chart-box chart-fixed">
          <h3>Ringkasan Pendapatan & Pengeluaran</h3>
          <div className="chart-wrapper">
            <Bar
              data={chartData}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { position: "bottom" } },
                scales: { y: { beginAtZero: true } }
              }}
            />
          </div>
        </div>

        {/* SUMMARY KEUANGAN */}
        <div className="card" style={{ marginTop: 18 }}>
          <h3>Ringkasan Keuangan Bulanan</h3>

          <div style={{ display: "flex", gap: 12, marginTop: 12 }}>
            <div className="card" style={{ padding: 12, minWidth: 160 }}>
              <div className="small">Pendapatan</div>
              <div style={{ fontWeight: 800 }}>
                Rp {summary.penerimaanSum.toLocaleString()}
              </div>
            </div>

            <div className="card" style={{ padding: 12, minWidth: 160 }}>
              <div className="small">Pengeluaran</div>
              <div style={{ fontWeight: 800 }}>
                Rp {summary.pengeluaranSum.toLocaleString()}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
