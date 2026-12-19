import { Navigate, Outlet } from "react-router-dom";

const getToken = () => localStorage.getItem("userToken");


export function ProtectedRoute() {
  return getToken() ? <Outlet /> : <Navigate to="/" replace />;
}


export function GuestRoute() {
  return getToken() ? <Navigate to="/home" replace /> : <Outlet />;
}