import { Outlet } from "react-router";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { useLanguage } from "../context/LanguageContext";

const MainLayout = ({ t, isDark, toggleTheme, children }) => {
  const { language, dir } = useLanguage();

  return (
    <div dir={dir} lang={language}>
      <header>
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
        isDark={isDark}
      />
      </header>

      <main className="grid grid-cols-1 md:grid-cols-2 min-h-screen bg-white px-4 py-6 text-gray-900 dark:bg-gray-950 dark:text-gray-100">
        {children}
        <Outlet />
      </main>
      
<footer>
  <Footer t={t} />
</footer>
      
    </div>
  );
};

export default MainLayout;