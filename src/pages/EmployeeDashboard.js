// src/pages/EmployeeDashboard.js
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

export default function EmployeeDashboard() {
  const { absensi } = useAppContext();
  const name = localStorage.getItem("name") || "Karyawan";
  const email = localStorage.getItem("email");

  const now = new Date();
  const month = now.getMonth();
  const year = now.getFullYear();

  /* =====================
     RINGKASAN ABSENSI
  ====================== */
  const summary = useMemo(() => {
    const data = absensi.filter(a => {
      if (!a.createdAt) return false;
      const d = new Date(a.createdAt);
      return (
        d.getMonth() === month &&
        d.getFullYear() === year &&
        a.userEmail === email
      );
    });

    return {
      masuk: data.filter(a => a.type === "masuk").length,
      pulang: data.filter(a => a.type === "pulang").length,
      hari: new Set(data.map(a => a.createdAt.slice(0, 10))).size,
      izin: 0,
    };
  }, [absensi, email, month, year]);

  /* =====================
     DATA CHART (KECIL)
  ====================== */
  const chartData = useMemo(() => {
    const days = new Date(year, month + 1, 0).getDate();
    const counts = new Array(days).fill(0);

    absensi.forEach(a => {
      if (!a.createdAt || a.userEmail !== email) return;
      const d = new Date(a.createdAt);
      if (d.getMonth() === month && d.getFullYear() === year) {
        counts[d.getDate() - 1] += 1;
      }
    });

    return {
      labels: counts.map((_, i) => i + 1),
      datasets: [
        {
          label: "Absensi",
          data: counts,
          backgroundColor: "#6b4423",
          borderRadius: 6,
        },
      ],
    };
  }, [absensi, email, month, year]);

  return (
    <>
      <Navbar />
      <div className="container">

        {/* WELCOME */}
        <div className="header-card">
          <div>
            <div className="h1">Selamat Datang, {name}</div>
            <div className="small">Dashboard Karyawan</div>
          </div>

          <Link to="/employee">
            <button className="btn">Buka Absensi</button>
          </Link>
        </div>

        {/* SUMMARY */}
        <div className="summary-grid">
          <div className="summary-card">
            <div className="label">Absen Masuk</div>
            <div className="value">{summary.masuk}</div>
          </div>
          <div className="summary-card">
            <div className="label">Absen Pulang</div>
            <div className="value">{summary.pulang}</div>
          </div>
          <div className="summary-card">
            <div className="label">Hari Hadir</div>
            <div className="value">{summary.hari}</div>
          </div>
          <div className="summary-card">
            <div className="label">Izin</div>
            <div className="value">{summary.izin}</div>
          </div>
        </div>

        {/* CHART KECIL */}
        <div className="chart-box" style={{ height: 260 }}>
          <h3 style={{ marginBottom: 8 }}>Grafik Absensi Bulan Ini</h3>
          <Bar
            data={chartData}
            options={{
              responsive: true,
              maintainAspectRatio: false,
              plugins: {
                legend: { display: false },
              },
              scales: {
                y: { beginAtZero: true },
              },
            }}
          />
        </div>

      </div>
    </>
  );
}
