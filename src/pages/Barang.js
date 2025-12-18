// =============================
//  Halaman BARANG + CHECKOUT + DISKON + STRUK + METODE PEMBAYARAN
// =============================
import React, { useState } from "react";
import Navbar from "../components/Navbar";
import { useAppContext } from "../Context/AppContext";

export default function Barang() {
  /* ====== IMPORT CONTEXT ====== */
  const {
    barang,
    addBarang,
    addTransaksiJual,
    rekapBarang,
    addRekapBarang,
  } = useAppContext();

  const userEmail = localStorage.getItem("email") || null;
  const userName = localStorage.getItem("name") || null;

  /* ================================
     FORM TAMBAH BARANG
  ================================= */
  const [nama, setNama] = useState("");
  const [harga, setHarga] = useState("");
  const [stok, setStok] = useState("");

  const submitBarang = (e) => {
    e.preventDefault();
    if (!nama || !harga) return alert("Nama & harga wajib diisi");
    addBarang({ nama, harga, stok: stok || 0 });
    setNama("");
    setHarga("");
    setStok("");
  };

  /* ================================
     KERANJANG
  ================================= */
  const [cart, setCart] = useState([]);

  const addToCart = (item) => {
    if (cart.find((c) => c.id === item.id))
      return alert("Barang sudah ada di keranjang!");
    setCart((prev) => [...prev, { ...item, qty: 1, hargaEdit: item.harga }]);
  };

  const updateQty = (id, qty) => {
    setCart((prev) =>
      prev.map((c) => (c.id === id ? { ...c, qty: Number(qty) } : c))
    );
  };

  const updateHarga = (id, harga) => {
    setCart((prev) =>
      prev.map((c) =>
        c.id === id ? { ...c, hargaEdit: Number(harga) } : c
      )
    );
  };

  const removeCartItem = (id) => {
    setCart((prev) => prev.filter((c) => c.id !== id));
  };

  /* ================================
     DISKON + PPN
  ================================= */
  const [diskonValue, setDiskonValue] = useState(0);
  const [useDiskonPercent, setUseDiskonPercent] = useState(true);
  const [usePPN, setUsePPN] = useState(false);

  const subtotal = cart.reduce((s, c) => s + c.qty * c.hargaEdit, 0);
  const diskon = useDiskonPercent ? (subtotal * diskonValue) / 100 : diskonValue;
  const afterDiscount = subtotal - diskon;
  const ppn = usePPN ? afterDiscount * 0.11 : 0;
  const total = afterDiscount + ppn;

  /* ================================
     METODE PEMBAYARAN (NEW)
  ================================= */
  const [metodeBayar, setMetodeBayar] = useState("Cash");

  /* ================================
     POPUP
  ================================= */
  const [showConfirm, setShowConfirm] = useState(false);
  const [showReceipt, setShowReceipt] = useState(false);
  const [receiptData, setReceiptData] = useState(null);

  /* ================================
     PROSES CHECKOUT
  ================================= */
  const processCheckout = async () => {
    if (cart.length === 0) return alert("Keranjang kosong!");

    for (let c of cart) {
    
      // Proses transaksi lengkap + stok + keuangan
      await addTransaksiJual({
        itemId: c.id,
        qty: c.qty,
        metode: metodeBayar,
        createdBy: userEmail,
      });
    }

    // STRUK
    setReceiptData({
      items: cart,
      subtotal,
      diskon,
      ppn,
      total,
      metode: metodeBayar,
      time: new Date().toLocaleString(),
      id: "TRX-" + Date.now(),
    });

    setCart([]);
    setShowConfirm(false);
    setShowReceipt(true);
  };

  /* ================================
     POPUP OVERLAY
  ================================= */
  const Popup = ({ children }) => (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: "rgba(0,0,0,0.45)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 9999,
        padding: 20,
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 430,
          background: "white",
          padding: 20,
          borderRadius: 18,
          boxShadow: "0 8px 25px rgba(0,0,0,0.25)",
        }}
      >
        {children}
      </div>
    </div>
  );

  return (
    <div>
      <Navbar />

      <div style={{ padding: 20 }}>
        <h2 style={{ marginBottom: 16 }}>Manajemen Barang</h2>

        {/* FORM TAMBAH BARANG */}
        <div className="card" style={{ marginBottom: 20 }}>
          <h3>Tambah Barang</h3>
          <form onSubmit={submitBarang}>
            <input
              className="input"
              placeholder="Nama barang"
              value={nama}
              onChange={(e) => setNama(e.target.value)}
              style={{ marginBottom: 10 }}
            />
            <input
              className="input"
              placeholder="Harga"
              type="number"
              value={harga}
              onChange={(e) => setHarga(e.target.value)}
              style={{ marginBottom: 10 }}
            />
            <input
              className="input"
              placeholder="Stok"
              type="number"
              value={stok}
              onChange={(e) => setStok(e.target.value)}
              style={{ marginBottom: 20 }}
            />
            <button className="btn" style={{ width: "100%" }}>
              Tambah Barang
            </button>
          </form>
        </div>

        {/* LIST BARANG */}
        <div className="card">
          <h3>Stok Barang</h3>
          {barang.map((b) => (
            <div className="list-item" key={b.id}>
              <div className="left">
                <b>{b.nama}</b>
                <div>Harga: Rp {b.harga.toLocaleString()}</div>
                <div>Stok: {b.stok}</div>
              </div>
              <button className="btn-gold" onClick={() => addToCart(b)}>
                + Keranjang
              </button>
            </div>
          ))}
        </div>

        {/* REKAP BARANG TERJUAL */}
        <div className="card" style={{ marginTop: 25 }}>
          <h3>Rekap Barang Terjual</h3>

          {rekapBarang.length === 0 && <p>Belum ada transaksi barang.</p>}

          {rekapBarang.map((r) => (
            <div key={r.id} className="list-item">
              <div className="left">
                <b>{r.nama}</b>
                <div>Qty: {r.qty}</div>
                <div>Harga: Rp {r.harga.toLocaleString()}</div>
                <div>Total: Rp {r.total.toLocaleString()}</div>
                <div style={{ fontSize: 12, color: "#777" }}>{r.tanggal}</div>
                <div className="small">
                  <i>Input oleh: {r.createdBy || "owner"}</i>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* KERANJANG */}
        <div className="card" style={{ marginTop: 25 }}>
          <h3>Keranjang Checkout</h3>

          {cart.length === 0 && <p>Keranjang kosong.</p>}

          {cart.map((c) => (
            <div key={c.id} className="list-item">
              <div className="left">
                <b>{c.nama}</b>

                <div style={{ display: "flex", gap: 8, marginTop: 6 }}>
                  <input
                    type="number"
                    className="input"
                    value={c.qty}
                    style={{ width: 70 }}
                    onChange={(e) => updateQty(c.id, e.target.value)}
                  />

                  <input
                    type="number"
                    className="input"
                    value={c.hargaEdit}
                    style={{ width: 120 }}
                    onChange={(e) => updateHarga(c.id, e.target.value)}
                  />
                </div>

                <div style={{ marginTop: 6 }}>
                  Subtotal:{" "}
                  <b>Rp {(c.qty * c.hargaEdit).toLocaleString()}</b>
                </div>
              </div>

              <button
                className="btn secondary"
                onClick={() => removeCartItem(c.id)}
              >
                Hapus
              </button>
            </div>
          ))}

          {cart.length > 0 && (
            <>
              {/* DISKON */}
              <div style={{ marginTop: 14 }}>
                <b>Diskon:</b>
                <div style={{ display: "flex", gap: 8 }}>
                  <input
                    type="number"
                    className="input"
                    value={diskonValue}
                    onChange={(e) => setDiskonValue(Number(e.target.value))}
                  />

                  <select
                    className="input"
                    onChange={(e) =>
                      setUseDiskonPercent(e.target.value === "percent")
                    }
                  >
                    <option value="percent">%</option>
                    <option value="nominal">Rp</option>
                  </select>
                </div>
              </div>

              {/* PPN */}
              <label style={{ marginTop: 10, display: "flex", gap: 8 }}>
                <input
                  type="checkbox"
                  checked={usePPN}
                  onChange={() => setUsePPN(!usePPN)}
                />
                Tambahkan PPN 11%
              </label>

              <hr style={{ marginTop: 16 }} />

              <h3>Total: Rp {total.toLocaleString()}</h3>

              <button
                className="btn-coffee"
                style={{ width: "100%", marginTop: 12 }}
                onClick={() => setShowConfirm(true)}
              >
                Checkout
              </button>
            </>
          )}
        </div>

        {/* POPUP CHECKOUT */}
        {showConfirm && (
          <Popup>
            <h3>Konfirmasi Checkout</h3>
            <p>Yakin ingin melanjutkan transaksi?</p>

            <ul>
              {cart.map((c) => (
                <li key={c.id}>
                  {c.nama} x{c.qty} — Rp{" "}
                  {(c.qty * c.hargaEdit).toLocaleString()}
                </li>
              ))}
            </ul>

            <h3>Total: Rp {total.toLocaleString()}</h3>

            {/* PILIH METODE PEMBAYARAN */}
            <div style={{ marginTop: 12 }}>
              <label><b>Metode Pembayaran</b></label>
              <select
                className="input"
                style={{ width: "100%", marginTop: 6 }}
                value={metodeBayar}
                onChange={(e) => setMetodeBayar(e.target.value)}
              >
                <option value="Cash">Cash</option>
                <option value="QRIS">QRIS</option>
                <option value="Gopay">Gopay</option>
                <option value="Ovo">Ovo</option>
                <option value="ShopeePay">ShopeePay</option>
                <option value="Transfer Bank">Transfer Bank</option>
              </select>
            </div>

            <div style={{ display: "flex", gap: 12, marginTop: 20 }}>
              <button className="btn" onClick={processCheckout} style={{ flex: 1 }}>
                Ya, Checkout
              </button>
              <button
                className="btn secondary"
                onClick={() => setShowConfirm(false)}
                style={{ flex: 1 }}
              >
                Batal
              </button>
            </div>
          </Popup>
        )}

        {/* STRUK */}
        {showReceipt && (
          <Popup>
            <h3 style={{ textAlign: "center" }}>Struk Pembelian</h3>
            <hr />

            <p>No: {receiptData.id}</p>
            <p>Waktu: {receiptData.time}</p>
            <p>Metode Pembayaran: <b>{receiptData.metode}</b></p>

            <ul>
              {receiptData.items.map((i) => (
                <li key={i.id}>
                  {i.nama} x{i.qty} — Rp{" "}
                  {(i.qty * i.hargaEdit).toLocaleString()}
                </li>
              ))}
            </ul>

            <hr />

            <p>Subtotal: Rp {receiptData.subtotal.toLocaleString()}</p>
            <p>Diskon: Rp {receiptData.diskon.toLocaleString()}</p>
            <p>PPN: Rp {receiptData.ppn.toLocaleString()}</p>

            <h3>Total: Rp {receiptData.total.toLocaleString()}</h3>

            <button
              className="btn"
              style={{ width: "100%", marginTop: 20 }}
              onClick={() => setShowReceipt(false)}
            >
              Tutup
            </button>
          </Popup>
        )}
      </div>
    </div>
  );
}
