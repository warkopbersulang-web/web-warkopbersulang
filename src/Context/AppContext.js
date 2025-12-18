// src/Context/AppContext.js
import React, { createContext, useContext, useEffect, useState } from "react";

const AppContext = createContext();

export function AppContextProvider({ children }) {
  // ===== state global =====
  const [users, setUsers] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);

  const [absensi, setAbsensi] = useState([]);
  const [ketidakhadiran, setKetidakhadiran] = useState([]);
  const [keuangan, setKeuangan] = useState([]);
  const [penggajian, setPenggajian] = useState([]);
  const [barang, setBarang] = useState([]);
  const [rekapBarang, setRekapBarang] = useState([]);
  const [foodReports, setFoodReports] = useState([]);

  // notifikasi (owner)
  const [notifications, setNotifications] = useState([]);

  const genId = () => `${Date.now()}-${Math.floor(Math.random() * 10000)}`;

  // ===== load localStorage =====
  useEffect(() => {
    const load = (key, setter) => {
      try {
        const saved = localStorage.getItem(key);
        if (saved) setter(JSON.parse(saved));
      } catch (err) {
        console.warn("Failed load", key, err);
      }
    };
    load("users", setUsers);
    load("absensi", setAbsensi);
    load("ketidakhadiran", setKetidakhadiran);
    load("keuangan", setKeuangan);
    load("penggajian", setPenggajian);
    load("barang", setBarang);
    load("rekapBarang", setRekapBarang);
    load("foodReports", setFoodReports);
    load("notifications", setNotifications);
  }, []);

  // ===== save localStorage =====
  useEffect(() => localStorage.setItem("users", JSON.stringify(users)), [users]);
  useEffect(() => localStorage.setItem("absensi", JSON.stringify(absensi)), [absensi]);
  useEffect(() => localStorage.setItem("ketidakhadiran", JSON.stringify(ketidakhadiran)), [ketidakhadiran]);
  useEffect(() => localStorage.setItem("keuangan", JSON.stringify(keuangan)), [keuangan]);
  useEffect(() => localStorage.setItem("penggajian", JSON.stringify(penggajian)), [penggajian]);
  useEffect(() => localStorage.setItem("barang", JSON.stringify(barang)), [barang]);
  useEffect(() => localStorage.setItem("rekapBarang", JSON.stringify(rekapBarang)), [rekapBarang]);
  useEffect(() => localStorage.setItem("foodReports", JSON.stringify(foodReports)), [foodReports]);
  useEffect(() => localStorage.setItem("notifications", JSON.stringify(notifications)), [notifications]);

  // ===== helper: push notification (owner) =====
  const addNotification = (payload) => {
    // payload: { type: 'absensi'|'food'|'sale'|'keuangan', title, message, meta }
    const n = {
      id: genId(),
      read: false,
      time: new Date().toISOString(),
      ...payload,
    };
    setNotifications(prev => [n, ...prev]);
    return n;
  };

  const markNotificationRead = (id) => {
    setNotifications(prev => prev.map(n => (n.id === id ? { ...n, read: true } : n)));
  };

  // ===== auth: addUser / loginUser =====
  const addUser = ({ name, email, password, role }) => {
    if (!role) throw new Error("Role wajib dipilih!");
    const exists = users.find(u => u.email === email && u.role === role);
    if (exists) throw new Error("Akun dengan email & role ini sudah ada!");
    const user = { id: genId(), name, email, password, role };
    setUsers(prev => [...prev, user]);
    return user;
  };

  const loginUser = ({ email, password, role }) => {
    return users.find(u => u.email === email && u.password === password && u.role === role) || null;
  };

  // ===== absensi =====
  const addAbsensi = async (data) => {
    // data expected: { userEmail, userName, type, photoURL, lat, lng, distance }
    const item = { id: genId(), ...data, createdAt: new Date().toISOString() };
    setAbsensi(prev => [item, ...prev]);

    // notif untuk owner
    addNotification({
      type: "absensi",
      title: "Absensi baru",
      message: `${data.userName || data.userEmail} melakukan absensi ${data.type}`,
      meta: { userEmail: data.userEmail }
    });

    return item;
  };

  const getAbsensiByUser = (email) => absensi.filter(a => a.userEmail === email);

  // ===== ketidakhadiran =====
  const addKetidakhadiran = async (data) => {
    const item = { id: genId(), ...data, createdAt: new Date().toISOString() };
    setKetidakhadiran(prev => [item, ...prev]);

    addNotification({
      type: "ketidakhadiran",
      title: "Pengajuan ketidakhadiran",
      message: `${data.userName || data.userEmail} mengajukan: ${data.alasan || "-"}`,
      meta: { userEmail: data.userEmail }
    });

    return item;
  };

  // ===== keuangan =====
  const addKeuangan = async ({ kind, tanggal, keterangan, jumlah, metode = "Cash", createdBy = null }) => {
    const item = {
      id: genId(),
      kind,
      tanggal: tanggal || new Date().toISOString().slice(0, 10),
      keterangan,
      jumlah: Number(jumlah) || 0,
      metode,
      createdBy,
      createdAt: new Date().toISOString()
    };
    setKeuangan(prev => [item, ...prev]);

    // notif owner if created by karyawan
    if (createdBy) {
      addNotification({
        type: kind === "penerimaan" ? "penerimaan" : "pengeluaran",
        title: kind === "penerimaan" ? "Penerimaan baru" : "Pengeluaran baru",
        message: `${createdBy} menambahkan ${kind}: ${keterangan} — Rp ${item.jumlah.toLocaleString()}`,
        meta: { createdBy }
      });
    }

    return item;
  };

  // ===== penggajian =====
  const addPenggajian = async ({ tanggal, namaKaryawan, keterangan, jumlah, createdBy = null }) => {
    const item = {
      id: genId(),
      tanggal: tanggal || new Date().toISOString().slice(0, 10),
      namaKaryawan,
      keterangan,
      jumlah: Number(jumlah) || 0,
      createdAt: new Date().toISOString()
    };
    setPenggajian(prev => [item, ...prev]);

    if (createdBy) {
      addNotification({
        type: "penggajian",
        title: "Penggajian dicatat",
        message: `${createdBy} mencatat penggajian untuk ${namaKaryawan} — Rp ${Number(jumlah).toLocaleString()}`,
        meta: { createdBy }
      });
    }

    return item;
  };

  // ===== barang & transaksi =====
  const addBarang = async ({ nama, harga, stok = 0 }) => {
    const item = { id: genId(), nama, harga: Number(harga) || 0, stok: Number(stok) || 0, createdAt: new Date().toISOString() };
    setBarang(prev => [item, ...prev]);
    return item;
  };

  const addRekapBarang = async (data) => {
    // data: { nama, qty, harga, total, createdBy }
    const item = { id: genId(), ...data, tanggal: new Date().toLocaleString(), createdAt: new Date().toISOString() };
    setRekapBarang(prev => [item, ...prev]);

    // notif owner
    if (data.createdBy) {
      addNotification({
        type: "sale",
        title: "Penjualan / Checkout",
        message: `${data.createdBy} menjual ${data.nama} x${data.qty} — Rp ${Number(data.total).toLocaleString()}`,
        meta: { createdBy: data.createdBy }
      });
    }

    return item;
  };

  const addTransaksiJual = async ({ itemId, qty = 1, metode = "Cash", createdBy = null }) => {
    const item = barang.find(b => b.id === itemId);
    if (!item) throw new Error("Barang tidak ditemukan!");
    const total = Number(item.harga) * Number(qty);

    // kurangi stok
    setBarang(prev => prev.map(b => (b.id === itemId ? { ...b, stok: b.stok - qty } : b)));

    // catat keuangan
    await addKeuangan({
      kind: "penerimaan",
      tanggal: new Date().toISOString().slice(0, 10),
      keterangan: `Penjualan ${item.nama} x${qty}`,
      jumlah: total,
      metode,
      createdBy
    });

    // rekap barang (single entry)
    await addRekapBarang({ nama: item.nama, qty, harga: item.harga, total, createdBy });

    return true;
  };

  // ===== food reports =====
  const addFoodReport = async ({ tanggal, keterangan, photoURL, createdByEmail, createdByName }) => {
    const item = {
      id: genId(),
      tanggal: tanggal || new Date().toISOString().slice(0, 10),
      keterangan,
      photoURL,
      createdByEmail,
      createdByName,
      createdAt: new Date().toISOString()
    };
    setFoodReports(prev => [item, ...prev]);

    addNotification({
      type: "food",
      title: "Laporan makanan baru",
      message: `${createdByName || createdByEmail} menambahkan laporan makanan`,
      meta: { createdByEmail }
    });

    return item;
  };

  // ===== utilities for owner =====
  const getActivities = (limit = 50) => {
    // combine absensi, keuangan, rekapBarang, foodReports, penggajian into a single sorted list
    const combined = [
      ...absensi.map(a => ({ kind: "absensi", time: a.createdAt, data: a })),
      ...keuangan.map(k => ({ kind: k.kind === "penerimaan" ? "penerimaan" : "pengeluaran", time: k.createdAt, data: k })),
      ...rekapBarang.map(r => ({ kind: "sale", time: r.createdAt, data: r })),
      ...foodReports.map(f => ({ kind: "food", time: f.createdAt, data: f })),
      ...penggajian.map(p => ({ kind: "penggajian", time: p.createdAt, data: p })),
    ];
    combined.sort((a, b) => new Date(b.time) - new Date(a.time));
    return combined.slice(0, limit);
  };

  // ===== export value =====
  const value = {
    // auth
    users, addUser, loginUser, currentUser, setCurrentUser,
    // absensi
    absensi, addAbsensi, getAbsensiByUser,
    // ketidakhadiran
    ketidakhadiran, addKetidakhadiran,
    // keuangan
    keuangan, addKeuangan,
    // penggajian
    penggajian, addPenggajian,
    // barang
    barang, addBarang, addTransaksiJual,
    // rekap
    rekapBarang, addRekapBarang,
    // food
    foodReports, addFoodReport,
    // notifications
    notifications, addNotification, markNotificationRead,
    // utilities
    getActivities,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  return useContext(AppContext);
}

export default AppContext;
