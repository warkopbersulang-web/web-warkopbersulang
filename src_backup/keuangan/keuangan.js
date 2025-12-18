import { useState } from "react";

export default function Keuangan() {
  const [records, setRecords] = useState([]);
  const [type, setType] = useState("pemasukan");
  const [amount, setAmount] = useState("");
  const [desc, setDesc] = useState("");

  const handleAdd = () => {
    setRecords([...records, { type, amount: parseFloat(amount), desc }]);
    setAmount("");
    setDesc("");
  };

  const total = records.reduce(
    (acc, r) => (r.type === "pemasukan" ? acc + r.amount : acc - r.amount),
    0
  );

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold text-amber-700 mb-4">Keuangan Warkop</h1>
      <div className="flex gap-2 mb-3">
        <select className="border p-2 rounded" value={type} onChange={(e) => setType(e.target.value)}>
          <option value="pemasukan">Pemasukan</option>
          <option value="pengeluaran">Pengeluaran</option>
        </select>
        <input className="border p-2 rounded" placeholder="Jumlah" value={amount} onChange={(e) => setAmount(e.target.value)} />
        <input className="border p-2 rounded w-64" placeholder="Keterangan" value={desc} onChange={(e) => setDesc(e.target.value)} />
        <button onClick={handleAdd} className="bg-amber-600 text-white px-4 rounded">Tambah</button>
      </div>

      <table className="w-full border mt-3">
        <thead>
          <tr className="bg-amber-200">
            <th className="p-2">Jenis</th>
            <th>Jumlah</th>
            <th>Keterangan</th>
          </tr>
        </thead>
        <tbody>
          {records.map((r, i) => (
            <tr key={i} className="text-center border-t">
              <td>{r.type}</td>
              <td>Rp {r.amount.toLocaleString()}</td>
              <td>{r.desc}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="text-right mt-4 font-bold text-amber-700">
        Total Saldo: Rp {total.toLocaleString()}
      </div>
    </div>
  );
}
