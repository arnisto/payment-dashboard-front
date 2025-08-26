import { useTranslation } from "react-i18next";

export default function LanguageSwitcher() {
  const { i18n } = useTranslation();
  const currentLang = i18n.language;

  const changeLang = (lang) => {
    i18n.changeLanguage(lang);
    localStorage.setItem("lang", lang);
  };

  const buttonBase = "px-3 py-1 rounded border transition-colors";
  const activeStyle = "bg-blue-600 text-white border-blue-600";
  const inactiveStyle =
    "bg-white text-gray-700 border-gray-300 hover:bg-gray-100";

  return (
    <div className="flex gap-2">
      {["en", "fr"].map((lang) => (
        <button
          key={lang}
          onClick={() => changeLang(lang)}
          className={`${buttonBase} ${
            currentLang === lang ? activeStyle : inactiveStyle
          }`}
        >
          {lang.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
