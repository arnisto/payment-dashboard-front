import LanguageSwitcher from "./LanguageSwitcher";
import { useTranslation } from "react-i18next";

export default function Header() {
  const { t } = useTranslation();
  return (
    <header className="bg-white shadow px-6 py-4 flex justify-between items-center">
      <h1 className="text-2xl font-bold text-gray-800">
        {t("dashboard.title")}
      </h1>
      <div className="flex items-center gap-4">
        <LanguageSwitcher />
        <div className="text-sm text-gray-500">Welcome, Lamjed</div>
      </div>{" "}
    </header>
  );
}
