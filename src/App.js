// src/App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import { AppContextProvider } from "./Context/AppContext";

// Pages
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import EmployeeDashboard from "./pages/EmployeeDashboard";
import OwnerDashboard from "./pages/OwnerDashboard";
import Keuangan from "./pages/Keuangan";
import Barang from "./pages/Barang";
import Penggajian from "./pages/Penggajian";
import Admin from "./pages/Admin";
import SlipGaji from "./pages/SlipGaji";
import Absensi from "./pages/Absensi";
import FoodReport from "./pages/FoodReport";

import "./App.css";

// =============== PROTECTED ROUTE ===============
function Protected({ children, roles }) {
  const role = localStorage.getItem("role");
  if (!role) return <Navigate to="/" replace />;
  if (roles && !roles.includes(role)) return <Navigate to="/" replace />;
  return children;
}

// =============== APP ===============
export default function App() {
  return (
    <AppContextProvider>
      <Router>
        <Routes>

          {/* AUTH */}
          <Route path="/" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* DASHBOARD */}
          <Route
            path="/dashboard"
            element={
              <Protected roles={["karyawan"]}>
                <Dashboard />
              </Protected>
            }
          />

          <Route
            path="/employee"
            element={
              <Protected roles={["karyawan"]}>
                <EmployeeDashboard />
              </Protected>
            }
          />

          <Route
            path="/owner"
            element={
              <Protected roles={["owner"]}>
                <OwnerDashboard />
              </Protected>
            }
          />

          {/* BARANG */}
          <Route
            path="/barang"
            element={
              <Protected roles={["owner", "karyawan"]}>
                <Barang />
              </Protected>
            }
          />

          {/* KEUANGAN */}
          <Route
            path="/keuangan"
            element={
              <Protected roles={["owner", "karyawan"]}>
                <Keuangan />
              </Protected>
            }
          />

          {/* ABSENSI */}
          <Route
            path="/absensi"
            element={
              <Protected roles={["owner", "karyawan"]}>
                <Absensi />
              </Protected>
            }
          />

          {/* LAPORAN MAKANAN */}
          <Route
  path="/laporan-makanan"
  element={
    <Protected roles={["owner", "karyawan"]}>
      <FoodReport />
    </Protected>
  }
/>


          {/* PENGGAJIAN */}
          <Route
            path="/penggajian"
            element={
              <Protected roles={["owner"]}>
                <Penggajian />
              </Protected>
            }
          />

          <Route
            path="/slip/:id"
            element={
              <Protected roles={["owner"]}>
                <SlipGaji />
              </Protected>
            }
          />

          {/* ADMIN */}
          <Route
            path="/admin"
            element={
              <Protected roles={["owner"]}>
                <Admin />
              </Protected>
            }
          />

          <Route path="*" element={<Navigate to="/" replace />} />

        </Routes>
      </Router>
    </AppContextProvider>
  );
}
