import { Route, Routes } from "react-router";
import Home from "./pages/Home";
import translations from "./translations";
import useLanguages from "./hooks/useLanguages";
import useTheme from "./hooks/useTheme";
import StoresPage from "./pages/StoresPage";
import MainLayout from "./layouts/MainLayout";
import StorePage from "./pages/StorePage";

function App() {
  const { language, isArabic, toggleLanguage } = useLanguages();
  const dir = isArabic ? "rtl" : "ltr";
  const { isDark, toggleTheme } = useTheme();
  const t = translations[language];

  return (
    <Routes>
      <Route
        element={
          <MainLayout
            t={t}
            language={language}
            isArabic={isArabic}
            isDark={isDark}
            toggleLanguage={toggleLanguage}
            toggleTheme={toggleTheme}
            dir={dir}
          />
        }
      >
        <Route path="/" element={<Home t={t} />} />
        <Route path="/stores" element={<StoresPage t={t} />} />
        <Route path="/stores/:slug" element={<StorePage t={t} dir={dir} />} />
      </Route>
    </Routes>
  );
}

export default App;
