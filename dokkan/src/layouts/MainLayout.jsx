import { Outlet } from "react-router";
import Header from "../components/Header";
import Footer from "../components/Footer";

const MainLayout = ({
  t,
  isArabic,
  isDark,
  toggleLanguage,
  toggleTheme,
}) => {
  return (
    <div dir={isArabic ? "rtl" : "ltr"} lang={isArabic ? "ar" : "en"}>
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
        <Outlet />
      </main>

      <Footer t={t} onLanguageChange={toggleLanguage} />
    </div>
  );
};

export default MainLayout;