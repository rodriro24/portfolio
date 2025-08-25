"use client";
import { createContext, useContext, useState, useEffect } from "react";
import { translations } from "../../assets/translations";

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState("en");

  useEffect(() => {
    const browserLang = navigator.language.split("-")[0]; 
    if (["en", "es", "zh"].includes(browserLang)) {
      setLanguage(browserLang);
    }
  }, []);

  const t = (section, key) => {
    return translations[section]?.[key]?.[language] 
      || translations[section]?.[key]?.en 
      || "";
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
