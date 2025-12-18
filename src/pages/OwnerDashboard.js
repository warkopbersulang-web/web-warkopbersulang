import React, { useMemo, useState } from "react";
import Navbar from "../components/Navbar";
import Modal from "../components/Modal";
import { useAppContext } from "../Context/AppContext";
// import { Bar } from "react-chartjs-2";

export default function OwnerDashboard() {
  const {
    absensi,
    keuangan,
    penggajian,
    notifications,
    markNotificationRead,
    getActivities,
    users
  } = useAppContext();

  const [openModal, setOpenModal] = useState(null);
  const [activityFilterEmail, setActivityFilterEmail] = useState("");
  const [showChart, setShowChart] = useState(true);

  /* ===============================
     KPI – ANGKA PENTING
  =============================== */
  const { totalPenerimaan, totalPengeluaran, saldo } = useMemo(() => {
    const penerimaan = keuangan
      .filter(k => k.kind === "penerimaan")
      .reduce((s, x) => s + Number(x.jumlah || 0), 0);

    const pengeluaran = keuangan
      .filter(k => k.kind === "pengeluaran")
      .reduce((s, x) => s + Number(x.jumlah || 0), 0);

    return {
      totalPenerimaan: penerimaan,
      totalPengeluaran: pengeluaran,
      saldo: penerimaan - pengeluaran
    };
  }, [keuangan]);

  const hasFinanceData = totalPenerimaan !== 0 || totalPengeluaran !== 0;

  /* ===============================
     ACTIVITY FEED
  =============================== */
  const unreadCount = notifications.filter(n => !n.read).length;

  const activities = useMemo(
    () => getActivities(200),
    [absensi, keuangan, penggajian, notifications]
  );

  const visibleActivities = activities.filter(a => {
    if (!activityFilterEmail) return true;
    const d = a.data || {};
    return (
      d.userEmail === activityFilterEmail ||
      d.createdBy === activityFilterEmail ||
      d.createdByEmail === activityFilterEmail ||
      d.namaKaryawan === activityFilterEmail
    );
  });

  return (
    <>
      <Navbar />
      <div className="container" style={{ padding: 18 }}>

        {/* HEADER */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
          <div>
            <h1 style={{ margin: 0 }}>Owner Dashboard</h1>
            <div className="small">Ringkasan keuangan & aktivitas</div>
          </div>

          <div style={{ display: "flex", gap: 8 }}>
            <button className="btn" onClick={() => setOpenModal("notifications")}>
              Notifikasi {unreadCount > 0 && <b>•{unreadCount}</b>}
            </button>
            <button className="btn-caramel" onClick={() => setOpenModal("absensi")}>
              Rekap Absensi
            </button>
          </div>
        </div>

        {/* KPI */}
        <div className="summary-grid" style={{ marginTop: 18 }}>
          <div className="summary-card">
            <div className="label">💰 Total Penerimaan (bulan ini)</div>
            <div className="value">Rp {totalPenerimaan.toLocaleString()}</div>
          </div>

          <div className="summary-card">
            <div className="label">📉 Total Pengeluaran (bulan ini)</div>
            <div className="value">Rp {totalPengeluaran.toLocaleString()}</div>
          </div>

          <div className="summary-card">
            <div className="label">💵 Saldo</div>
            <div
              className="value"
              style={{ color: saldo >= 0 ? "#2e7d32" : "#c62828" }}
            >
              Rp {saldo.toLocaleString()}
            </div>
          </div>
        </div>

        {/* TOGGLE GRAFIK */}
        {hasFinanceData && (
          <div style={{ marginTop: 14, display: "flex", alignItems: "center", gap: 10 }}>
            <input
              type="checkbox"
              checked={showChart}
              onChange={() => setShowChart(prev => !prev)}
            />
            <b>{showChart ? "Sembunyikan Grafik" : "Tampilkan Grafik"}</b>
          </div>
        )}

        {/* GRAFIK (AUTO HIDE) */}
        {hasFinanceData && showChart && (
          <div className="card" style={{ marginTop: 14 }}>
            <h4>Grafik Keuangan Bulanan</h4>
            <div className="small">
              Grafik hanya tampil jika ada data
            </div>
          </div>
        )}

        {/* MAIN CONTENT */}
        <div style={{ marginTop: 14, display: "grid", gridTemplateColumns: "1fr 360px", gap: 12 }}>
          <div className="card">
            <h4>Activity Feed</h4>

            <div style={{ display: "flex", gap: 8, marginBottom: 10 }}>
              <select
                className="select"
                value={activityFilterEmail}
                onChange={e => setActivityFilterEmail(e.target.value)}
              >
                <option value="">Semua Karyawan</option>
                {users
                  .filter(u => u.role === "karyawan")
                  .map(u => (
                    <option key={u.email} value={u.email}>
                      {u.name}
                    </option>
                  ))}
              </select>

              <button
                className="btn secondary"
                onClick={() => setActivityFilterEmail("")}
              >
                Reset
              </button>
            </div>

            {visibleActivities.length === 0 ? (
              <div className="small">Belum ada aktivitas</div>
            ) : (
              visibleActivities.map(a => (
                <div key={`${a.time}-${a.kind}`} className="list-item">
                  <div className="left">
                    <b>{a.kind}</b>
                    <div className="small">
                      {new Date(a.time).toLocaleString()}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="card">
            <h4>Notifikasi Terbaru</h4>

            {notifications.length === 0 ? (
              <div className="small">Belum ada notifikasi</div>
            ) : (
              notifications.map(n => (
                <div key={n.id} className="list-item">
                  <div className="left">
                    <b>{n.title}</b>
                    <div className="small">{n.message}</div>
                  </div>

                  {!n.read && (
                    <div className="right">
                      <button
                        className="btn"
                        onClick={() => markNotificationRead(n.id)}
                      >
                        Tandai dibaca
                      </button>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>

        {/* MODAL ABSENSI */}
        <Modal
          title="Rekap Absensi"
          open={openModal === "absensi"}
          onClose={() => setOpenModal(null)}
        >
          {absensi.length === 0 ? (
            <div className="small">Belum ada absensi</div>
          ) : (
            absensi.map(a => (
              <div key={a.id} className="list-item">
                <b>{a.userName} — {a.type}</b>
              </div>
            ))
          )}
        </Modal>

        {/* MODAL NOTIFIKASI */}
        <Modal
          title="Notifikasi"
          open={openModal === "notifications"}
          onClose={() => setOpenModal(null)}
        >
          {notifications.map(n => (
            <div key={n.id} className="list-item">
              <b>{n.title}</b>
            </div>
          ))}
        </Modal>

      </div>
    </>
  );
}
