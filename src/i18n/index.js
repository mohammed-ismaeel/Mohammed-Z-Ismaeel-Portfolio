import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import en from "./locales/en.json";
import ar from "./locales/ar.json";

const resources = {
  en: { translation: en },
  ar: { translation: ar },
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: "en",
    supportedLngs: ["en", "ar"],
    returnEmptyString: true,
    detection: {
      order: ["localStorage", "navigator"],
      caches: ["localStorage"],
      lookupLocalStorage: "portfolio_lang",
    },
    interpolation: {
      escapeValue: false,
    },
  });

export const applyDirection = (lang) => {
  const isRtl = lang === "ar";
  document.documentElement.lang = lang;
  document.documentElement.dir = isRtl ? "rtl" : "ltr";
  if (isRtl) {
    document.documentElement.classList.add("rtl");
    document.body.classList.add("rtl");
  } else {
    document.documentElement.classList.remove("rtl");
    document.body.classList.remove("rtl");
  }
};

applyDirection(i18n.language ? i18n.language.split("-")[0] : "en");

i18n.on("languageChanged", (lng) => {
  const cleanLang = lng ? lng.split("-")[0] : "en";
  applyDirection(cleanLang);
});

export default i18n;

