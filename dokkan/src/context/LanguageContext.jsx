import { createContext, useContext, useEffect, useState } from "react";
import translations from "../translations";

const LanguageContext = createContext(null);
export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(() => {
const savedLanguage = localStorage.getItem("language");
return savedLanguage === "en" ? "en" : "ar"
  });
  const isArabic = language === "ar";
  const dir = isArabic ? "rtl" : "ltr";
  const t = translations[language];
  const toggleLanguage = () => {
    setLanguage((currentLanguage) => 
        currentLanguage === "ar" ? "en" : "ar"
    );
  };

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = dir;
    localStorage.setItem("language" , language)
  },[language, dir]);

  return (
    <LanguageContext.Provider 
    value={{language, isArabic, dir, t, toggleLanguage}}>
        {children}
        </LanguageContext.Provider>
        
  );
  
}; 
export const useLanguage = () => {
  const context = useContext(LanguageContext);

  if (context === null) {
    throw new Error("useLanguage must be used inside LanguageProvider");
  }

  return context;
};


