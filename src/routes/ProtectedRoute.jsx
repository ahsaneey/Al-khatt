import { Navigate, Outlet } from "react-router-dom";

function ProtectedRoute() {
  const user = JSON.parse(localStorage.getItem("loggedUser"));

  return user ? <Outlet /> : <Navigate to="/login" replace />;
}

export default ProtectedRoute;