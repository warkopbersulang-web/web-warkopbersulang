// simple wrapper - not used in router since App.js has Protected - included for completeness
import React from "react";
import { Navigate } from "react-router-dom";

export default function PrivateRoute({ children, roles }) {
  const role = localStorage.getItem("role");
  if (!role) return <Navigate to="/" replace />;
  if (roles && !roles.includes(role)) return <Navigate to="/" replace />;
  return children;
}
