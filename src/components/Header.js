import React from "react";

export default function Header({ title, right }) {
  return (
    <div className="nav" style={{ marginBottom: 12 }}>
      <div style={{ fontWeight: 800 }}>{title}</div>
      <div>{right}</div>
    </div>
  );
}
