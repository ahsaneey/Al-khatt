import React from "react";
import { Navigate, Outlet } from "react-router-dom";

const AdminProtectedRoute = () => {
  const userData = localStorage.getItem("adminUser");
  const user = userData ? JSON.parse(userData) : null;

  if (user && user.role === "admin") {
    return <Outlet />;
  } else {
    return <Navigate to="/login" replace />;
  }
};

export default AdminProtectedRoute;