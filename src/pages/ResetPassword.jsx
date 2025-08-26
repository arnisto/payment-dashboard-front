import { useState } from "react";
import { useTranslation } from "react-i18next";
import toast from "react-hot-toast";
import api from "../api/axios";
import { Link } from "react-router-dom";

export default function ResetPassword() {
  const { t } = useTranslation();
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (!email || !code || !newPassword) {
      toast.error(t("auth.fillAll", { defaultValue: "Please fill all fields" }));
      return;
    }
    setLoading(true);
    api
      .post("/users/reset-password", {
        email,
        newPassword,
        adminCode: code,
      })
      .then(() => {
        toast.success(t("auth.resetOk", { defaultValue: "Password reset successful" }));
      })
      .catch(() => toast.error(t("auth.resetFail", { defaultValue: "Password reset failed" })))
      .finally(() => setLoading(false));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <form onSubmit={submit} className="bg-white p-6 rounded shadow w-full max-w-sm">
        <h1 className="text-2xl font-semibold mb-2 text-gray-800">{t("auth.resetTitle", { defaultValue: "Reset Password" })}</h1>
        <p className="text-sm text-gray-500 mb-4">{t("auth.subtitle", { defaultValue: "Access your dashboard" })}</p>
        <input
          type="email"
          className="w-full mb-3 p-2 border border-gray-300 rounded"
          placeholder={t("auth.email", { defaultValue: "Email" })}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="text"
          className="w-full mb-3 p-2 border border-gray-300 rounded"
          placeholder={t("auth.adminCode", { defaultValue: "Admin reset code" })}
          value={code}
          onChange={(e) => setCode(e.target.value)}
        />
        <input
          type="password"
          className="w-full mb-4 p-2 border border-gray-300 rounded"
          placeholder={t("auth.newPassword", { defaultValue: "New password" })}
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
        />
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50"
        >
          {loading ? t("common.creating", { defaultValue: "Creating..." }) : t("auth.reset", { defaultValue: "Reset" })}
        </button>
        <div className="text-center mt-3">
          <Link to="/login" className="text-sm text-blue-700 underline">
            {t("auth.login", { defaultValue: "Login" })}
          </Link>
        </div>
      </form>
    </div>
  );
}


