import {
  MdHistory,
  MdHome,
  MdLock,
  MdPayment,
  MdPeople,
  MdPerson,
  MdReceipt,
} from "react-icons/md";

import { NavLink, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function Sidebar() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("auth_token");
    localStorage.removeItem("auth_user");
    navigate("/login", { replace: true });
  };

  const links = [
    { name: t("dashboard.home"), path: "/", icon: <MdHome /> },
    { name: t("dashboard.users"), path: "/users", icon: <MdPeople /> },
    { name: t("dashboard.payments"), path: "/payments", icon: <MdPayment /> },
    { name: t("dashboard.bills"), path: "/bills", icon: <MdReceipt /> },
    {
      name: t("dashboard.permissions"),
      path: "/permissions",
      icon: <MdLock />,
    },
    { name: t("dashboard.logs"), path: "/logs", icon: <MdHistory /> },
    { name: t("dashboard.profile"), path: "/profile", icon: <MdPerson /> },
  ];

  return (
    <aside className="w-64 bg-gray-800 text-white h-screen p-4 flex flex-col justify-between">
      <div>
        <h2 className="text-xl font-bold mb-6">{t("dashboard.title")}</h2>
        <nav className="space-y-4">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-2 rounded transition-colors duration-200 hover:bg-gray-700 ${
                  isActive ? "bg-gray-700 font-semibold" : ""
                }`
              }
            >
              <span className="text-lg">{link.icon}</span>
              {link.name}
            </NavLink>
          ))}
        </nav>
      </div>
      <div className="mt-6">
        <button
          onClick={logout}
          className="w-full bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
        >
          {t("auth.logout", { defaultValue: "Logout" })}
        </button>
      </div>
    </aside>
  );
}
