import React from "react";
import { useTranslation } from "react-i18next";
import { TbWorld } from "react-icons/tb";

const LanguageSwitcher = ({ className = "" }) => {
  const { i18n, t } = useTranslation();
  const currentLang = (i18n.language || "en").split("-")[0];

  const handleToggle = (lang) => {
    if (lang !== currentLang) {
      i18n.changeLanguage(lang);
    }
  };

  return (
    <div
      className={`language-switcher inline-flex items-center gap-1 max-sm:gap-0.5 p-1 max-sm:p-0.5 rounded-xl bg-slate-800/60 border border-blue/20 backdrop-blur-md shadow-[0_0_20px_rgba(56,189,248,0.12)] shrink-0 ${className}`}
      role="group"
      aria-label={t("navigation.switchLanguage")}
    >
      <div
        className="px-1.5 max-sm:px-1 text-blue text-sm max-sm:text-xs flex items-center"
        aria-hidden="true"
      >
        <TbWorld className="text-base max-sm:text-sm" />
      </div>
      <button
        type="button"
        onClick={() => handleToggle("en")}
        aria-pressed={currentLang === "en"}
        className={`px-2.5 max-sm:px-2 py-1 max-sm:py-0.5 text-xs max-sm:text-[11px] font-bold rounded-lg transition-all duration-300 ${
          currentLang === "en"
            ? "bg-blue text-blacky shadow-[0_0_15px_rgba(56,189,248,0.4)]"
            : "text-slate-300 hover:text-white hover:bg-slate-700/50"
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => handleToggle("ar")}
        aria-pressed={currentLang === "ar"}
        className={`px-2.5 max-sm:px-2 py-1 max-sm:py-0.5 text-xs max-sm:text-[11px] font-bold rounded-lg transition-all duration-300 ${
          currentLang === "ar"
            ? "bg-blue text-blacky shadow-[0_0_15px_rgba(56,189,248,0.4)]"
            : "text-slate-300 hover:text-white hover:bg-slate-700/50"
        }`}
      >
        AR
      </button>
    </div>
  );
};

export default LanguageSwitcher;
