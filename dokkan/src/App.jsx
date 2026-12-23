import { Route, Routes } from "react-router";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import translations from "./translations";
import useLanguages from "./hooks/useLanguages";
import useTheme from "./hooks/useTheme";

function App() {
  const { language, isArabic, toggleLanguage } = useLanguages();
  const { isDark, toggleTheme } = useTheme();
  const t = translations[language];

  return (
    <div dir={isArabic ? "rtl" : "ltr"} lang={language}>
      <Header
        brand={t.brand}
        logoLight={t.logoLight}
        logoDark={t.logoDark}
        searchPlaceholder={t.searchPlaceholder}
        storesLink={t.storesLink}
        themeButton={t.themeButton}
        languageButton={t.languageButton}
        cartLabel={t.cartLabel}
        loginButton={t.loginButton}
        signupButton={t.signupButton}
        onThemeChange={toggleTheme}
        onLanguageChange={toggleLanguage}
        isDark={isDark}
      />

      <main className="min-h-screen bg-white px-4 py-6 text-gray-900 dark:bg-gray-950 dark:text-gray-100">
        <Routes>
          <Route path="/" element={<Home t={t} />} />
        </Routes>
      </main>
      <Footer
  t={t}
  onLanguageChange={toggleLanguage}
/>
    </div>
  );
}

export default App;
