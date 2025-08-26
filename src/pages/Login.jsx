import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import toast from "react-hot-toast";
import api from "../api/axios";

export default function Login() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showReset, setShowReset] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const [resetCode, setResetCode] = useState("");
  const [resetPassword, setResetPassword] = useState("");
  const fillSuperAdmin = () => {
    setEmail("superadmin@example.com");
    setPassword("supersecure");
    toast("Superadmin filled", { icon: "🔑" });
  };

  const submit = (e) => {
    e.preventDefault();
    setLoading(true);
    api
      .post("/users/login", { email, password })
      .then((res) => {
        localStorage.setItem("auth_token", res.data.token);
        localStorage.setItem("auth_user", JSON.stringify(res.data.user));
        toast.success(t("auth.loginSuccess", { defaultValue: "Logged in" }));
        navigate("/");
      })
      .catch(() => toast.error(t("auth.loginFailed", { defaultValue: "Login failed" })))
      .finally(() => setLoading(false));
  };

  const doReset = (e) => {
    e.preventDefault();
    if (!resetEmail || !resetPassword || !resetCode) {
      toast.error(t("auth.fillAll", { defaultValue: "Please fill all fields" }));
      return;
    }
    api
      .post("/users/reset-password", {
        email: resetEmail,
        newPassword: resetPassword,
        adminCode: resetCode,
      })
      .then(() => {
        toast.success(t("auth.resetOk", { defaultValue: "Password reset successful" }));
        setShowReset(false);
        setEmail(resetEmail);
        setPassword(resetPassword);
      })
      .catch(() => toast.error(t("auth.resetFail", { defaultValue: "Password reset failed" })));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <form onSubmit={submit} className="bg-white p-6 rounded shadow w-full max-w-sm">
        <h1 className="text-2xl font-semibold mb-2 text-gray-800">{t("auth.login", { defaultValue: "Login" })}</h1>
        <p className="text-sm text-gray-500 mb-4">{t("auth.subtitle", { defaultValue: "Access your dashboard" })}</p>
        <button
          type="button"
          onClick={fillSuperAdmin}
          className="w-full mb-3 bg-yellow-100 text-yellow-800 px-3 py-2 rounded"
        >
          {t("auth.fillSuperadmin", { defaultValue: "Use default Superadmin" })}
        </button>
        <input
          type="email"
          className="w-full mb-3 p-2 border border-gray-300 rounded"
          placeholder={t("auth.email", { defaultValue: "Email" })}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          className="w-full mb-4 p-2 border border-gray-300 rounded"
          placeholder={t("auth.password", { defaultValue: "Password" })}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button
          type="submit"
          disabled={loading || !email || !password}
          className="w-full bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50"
        >
          {loading ? t("common.creating", { defaultValue: "Creating..." }) : t("auth.login", { defaultValue: "Login" })}
        </button>
        <div className="text-center mt-3">
          <Link to="/reset" className="text-sm text-blue-700 underline">
            {t("auth.forgot", { defaultValue: "Forgot password?" })}
          </Link>
        </div>
      </form>
    </div>
  );
}


