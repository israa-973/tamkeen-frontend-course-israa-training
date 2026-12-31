import { useState, useEffect } from "react";
import { Link } from "react-router";
import SearchInput from "../components/SearchInput";
import StoreCard from "./StoreCard";
import { useLanguage } from "../context/LanguageContext";

function StoreFilters({ categories, stores }) {
  const { t } = useLanguage();
  const [searchText, setSearchText] = useState("");
  const [debouncedSearchText, setDebouncedSearchText] = useState("");
  useEffect(() => {
  const timer = setTimeout(() => {
    setDebouncedSearchText(searchText);
  }, 500);

  return () => clearTimeout(timer);
}, [searchText]);

  const [selectedCategoryId, setSelectedCategoryId] = useState("all");

  const matchingStores = stores.filter((store) => {
  const storeName = store.name?.toLowerCase() || "";
  const search = debouncedSearchText.trim().toLowerCase();

  const matchesSearch = storeName.includes(search);

  const matchesCategory =
    selectedCategoryId === "all" ||
    String(store.categoryId) === String(selectedCategoryId);

  return matchesSearch && matchesCategory;
});

  return (
    <section className="mx-auto mt-10 w-full max-w-7xl">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-brand dark:text-primary">
            {t.storesEyebrow}
          </p>

          <h1 className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">
            {t.storesTitle}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <SearchInput
            value={searchText}
            onChange={setSearchText}
            placeholder={t.storeSearchPlaceholder}
            className="sm:w-72"
          />

          <Link to="/stores" className="text-sm font-semibold hover:underline">
            {t.browseAllStores}
          </Link>
        </div>
      </div>

      <div className="mt-5 flex w-full gap-2 overflow-x-auto pb-2" dir="rtl">
  <button
    type="button"
    onClick={() => setSelectedCategoryId("all")}
    className={`flex h-10 shrink-0 items-center gap-2 rounded-md border px-4 text-sm transition ${
      selectedCategoryId === "all"
        ? "border-gray-900 bg-gray-900 font-semibold text-white"
        : "border-stone-200 bg-white text-gray-700 hover:bg-stone-50 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300"
    }`}
  >
    <span>{t.allStores}</span>
  </button>

  {categories.map((category) => (
    <button
      key={category.id}
      type="button"
      onClick={() => setSelectedCategoryId(category.id)}
      className={`flex h-10 shrink-0 items-center gap-2 rounded-md border px-4 text-sm transition ${
        String(selectedCategoryId) === String(category.id)
          ? "border-gray-900 bg-gray-900 font-semibold text-white"
          : "border-stone-200 bg-white text-gray-700 hover:bg-stone-50 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300"
      }`}
    >
      <span>{category.name}</span>
    </button>
  ))}
</div>

      <p className="mt-4 text-sm text-gray-600 dark:text-gray-300">
        {t.storeResultsCount.replace("{count}", String(matchingStores.length))}
      </p>

      <div className="mt-3 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {matchingStores.length > 0 ? (
          matchingStores.map((store) => (
            <StoreCard key={store.id} store={store} />
          ))
        ) : (
          <p className="col-span-full py-10 text-center">
            {t.noStoresFound}
          </p>
        )}
      </div>
    </section>
  );
}

export default StoreFilters;