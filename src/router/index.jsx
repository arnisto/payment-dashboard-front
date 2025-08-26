import { BrowserRouter, Route, Routes } from "react-router-dom";

import Bills from "../pages/Bills";
import DashboardLayout from "../layouts/DashboardLayout";
import Home from "../pages/Home";
import Logs from "../pages/Logs";
import Payments from "../pages/Payments";
import Permissions from "../pages/Permissions";
import Profile from "../pages/Profile";
import Users from "../pages/Users";

export default function AppRouter() {
  return (
    <BrowserRouter>
      <DashboardLayout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/users" element={<Users />} />
          <Route path="/payments" element={<Payments />} />
          <Route path="/bills" element={<Bills />} />
          <Route path="/profile" element={<Profile />} />

          <Route path="/permissions" element={<Permissions />} />
          <Route path="/logs" element={<Logs />} />
        </Routes>
      </DashboardLayout>
    </BrowserRouter>
  );
}
