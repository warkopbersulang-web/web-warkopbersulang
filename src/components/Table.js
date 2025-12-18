import React from "react";

export default function Table({ columns = [], data = [] }) {
  return (
    <table className="table">
      <thead>
        <tr>
          {columns.map((c, i) => <th key={i}>{c}</th>)}
        </tr>
      </thead>
      <tbody>
        {data.map((r, i) => (
          <tr key={i}>
            {columns.map((c, j) => <td key={j}>{r[c] ?? "-"}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
<div className="table-responsive">
<table> ... </table>
</div>