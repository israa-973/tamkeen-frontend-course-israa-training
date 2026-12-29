import { Route, Routes } from "react-router";
import Home from "./pages/Home";
import translations from "./translations";
import { useLanguage } from "./context/LanguageContext";
import StoresPage from "./pages/StoresPage";
import MainLayout from "./layouts/MainLayout";
import StorePage from "./pages/StorePage";

function App() {
  const { language, dir } = useLanguage();
  const t = translations[language];
  

  return (
    <Routes>
      <Route
        element={
          <MainLayout
            t={t}
            language={language}
            dir={dir}
          />
        }
      >
        <Route path="/" element={<Home t={t} language={language} dir={dir} />} />
        <Route path="/stores" element={<StoresPage t={t} language={language} />} />
        <Route path="/stores/:slug" element={<StorePage t={t} dir={dir} />} />
      </Route>
    </Routes>
  );
}

export default App;
