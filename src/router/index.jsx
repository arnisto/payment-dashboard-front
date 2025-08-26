import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import Bills from "../pages/Bills";
import DashboardLayout from "../layouts/DashboardLayout";
import Home from "../pages/Home";
import Logs from "../pages/Logs";
import Payments from "../pages/Payments";
import Permissions from "../pages/Permissions";
import Profile from "../pages/Profile";
import Users from "../pages/Users";
import Login from "../pages/Login";
import ResetPassword from "../pages/ResetPassword";

export default function AppRouter() {
  const isAuthed = !!localStorage.getItem("auth_token");
  const Private = ({ children }) => (isAuthed ? children : <Navigate to="/login" replace />);
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/reset" element={<ResetPassword />} />
        <Route
          path="/*"
          element={
            <DashboardLayout>
              <Routes>
                <Route path="/" element={<Private><Home /></Private>} />
                <Route path="/users" element={<Private><Users /></Private>} />
                <Route path="/payments" element={<Private><Payments /></Private>} />
                <Route path="/bills" element={<Private><Bills /></Private>} />
                <Route path="/profile" element={<Private><Profile /></Private>} />
                <Route path="/permissions" element={<Private><Permissions /></Private>} />
                <Route path="/logs" element={<Private><Logs /></Private>} />
              </Routes>
            </DashboardLayout>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
