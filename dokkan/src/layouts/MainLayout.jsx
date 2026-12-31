import { Outlet } from "react-router";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { useLanguage } from "../context/LanguageContext";

const MainLayout = () => {
  const { language, dir } = useLanguage();

  return (
    <div dir={dir} lang={language}>
<Header />

      <main className="min-h-screen bg-white px-4 py-6 text-gray-900 dark:bg-gray-950 dark:text-gray-100">
        <Outlet />
      </main>

<Footer />
    </div>
  );
};

export default MainLayout;