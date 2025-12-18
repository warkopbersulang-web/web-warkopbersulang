import React from "react";
import Navbar from "../components/Navbar";

export default function Admin(){
  return (
    <>
      <Navbar />
      <div className="container">
        <div className="card">
          <h2>Admin Panel</h2>
          <p className="small">Tempat untuk fitur admin tambahan (manajemen user, setting, dsb).</p>
        </div>
      </div>
    </>
  );
}
