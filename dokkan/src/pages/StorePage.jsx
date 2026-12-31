import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { getStoreDetails, imageURL } from "../services/storesApi";
import { useLanguage } from "../context/LanguageContext";
import StoreHomeTab from "../components/store/StoreHomeTab";
import StoreProductsTab from "../components/store/StoreProductsTab"
import StoreAboutTab from "../components/store/StoreProductsTab"
import StoreContactTab from "../components/store/StoreProductsTab"

const TABS = ["home", "products", "about", "contact"];

const StorePage = () => {
  const { t, language } = useLanguage();
  const { slug } = useParams();
  const [store, setStore] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

const [activeTab, setActiveTab] = useState("home");

  useEffect(() => {
    async function loadStore() {
      try {
        setLoading(true);
        setError(null);


        const result = await getStoreDetails(slug, language);
setStore(result.data);
      } catch (requestError) {
        setError(requestError.message);
      } finally {
        setLoading(false);
      }
    }

    loadStore();
  }, [slug, language]);

  if (loading) {
    return <p>{t.loadingStores}</p>;
  }

  if (error) {
    return <p className="text-red-600">{error}</p>;
  }

  if (!store) {
    return <p>{t.noStoresFound}</p>;
  }


  return (
    <section>
      <div className="bg-white dark:bg-gray-900 ">
        <div className="mx-auto w-full max-w-7xl">
            <div className="flex min-h-56 items-center justify-center">
          {store.logo ? (
            <img
              src={imageURL(store.logo)}
              alt={store.shop_name}
              className="h-32 w-32 rounded-full object-contain"
            />
          ) : (
            <span className="flex h-20 w-20 items-center justify-center rounded-full bg-brand text-3xl font-bold text-white">
              {store.shop_name?.charAt(0) || "?"}
            </span>
          )}
        </div>

        <div className="p-6">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            {store.shop_name}
          </h1>

          {store.description && (
            <p className="mt-3 max-w-2xl text-gray-600 dark:text-gray-300">
              {store.description}
            </p>
          )}
        </div>
        </div>
      </div>
      <div className="mx-auto w-full max-w-7xl">
        <nav className="mt-6 flex gap-6 overflow-x-auto border-b border-stone-200 dark:border-gray-700">
  {TABS.map((tab) => {
    const translationKey =
      `storeTab${tab.charAt(0).toUpperCase()}${tab.slice(1)}`;

    return (
      <button
        key={tab}
        type="button"
        onClick={() => setActiveTab(tab)}
        className={`whitespace-nowrap border-b-2 px-1 pb-3 text-sm font-semibold transition-colors ${
          activeTab === tab
            ? "border-brand text-brand dark:text-primary"
            : "border-transparent text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
        }`}
      >
        {t[translationKey]}
      </button>
    );
  })}
</nav>

<div className="py-6">

{activeTab === "home" && <StoreHomeTab store={store} />}
{activeTab === "products" && <StoreProductsTab store={store} />}
{activeTab === "about" && <StoreAboutTab store={store} />}
{activeTab === "contact" && <StoreContactTab />}
</div>
      </div>
    </section>
  );
};
export default StorePage;