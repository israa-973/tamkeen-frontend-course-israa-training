import { useEffect, useState } from "react";
import {
  getStores,
  getCategories,
  getGovernorates,
} from "../services/storesApi";
import StoreCard from "../components/StoreCard";
import SearchInput from "../components/SearchInput";
import { useLanguage } from "../context/LanguageContext";

function StoresPage() {
    const{ t, language } = useLanguage();
  const [stores, setStores] = useState([]);
  const [categories, setCategories] = useState([]);
  const [governorates, setGovernorates] = useState([]);
  const [selectedCategoryId, setSelectedCategoryId] = useState("all");
  const [selectedGovernorateId, setSelectedGovernorateId] = useState("all");
  const [onlyWithOffers, setOnlyWithOffers] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [sortBy, setSortBy] = useState("newest");
const filteredStores = stores.filter((store) => {
  const matchesOffers = !onlyWithOffers || store.offersCount > 0;

  const matchesSearch = store.name
    .toLowerCase()
    .includes(searchText.trim().toLowerCase());

  const matchesCategory =
    selectedCategoryId === "all" ||
    String(store.categoryId) === String(selectedCategoryId);

  const matchesGovernorate =
    selectedGovernorateId === "all" ||
    String(store.governorateId) === String(selectedGovernorateId);

  return (
    matchesSearch &&
    matchesCategory &&
    matchesOffers &&
    matchesGovernorate
  );
});

const sortedStores = [...filteredStores].sort((storeA, storeB) => {
  if (sortBy === "name") {
    return storeA.name.localeCompare(storeB.name);
  }

  if (sortBy === "products") {
    return (storeB.productsCount ?? 0) - (storeA.productsCount ?? 0);
  }

  if (sortBy === "offers") {
    return (storeB.offersCount ?? 0) - (storeA.offersCount ?? 0);
  }

  return new Date(storeB.createdAt) - new Date(storeA.createdAt);
});

  useEffect(() => {
    // getStores
    getStores(language)
      .then((result) => {
        setStores(result);
      })
      .catch((error) => {
        console.error("تعذّر تحميل المتاجر:", error);
        
      });
// getCategories
      getCategories(language)
      
  .then((result) => {
    setCategories(result);
    
  })
  .catch((error) => {
    console.error("تعذّر تحميل التصنيفات:", error);
  });
// getGovernorates
  getGovernorates(language)
  .then((result) => {
    setGovernorates(result.governorates);
  })
  .catch((error) => {
    console.error("تعذّر تحميل المحافظات:", error);
  });
  }, [language]);

  return (
  <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
    <div className="mb-7">
      <p className="text-xs font-medium text-stone-500">
        {t.storeDirectory}
      </p>

      <h1 className="mt-1 text-3xl font-bold text-gray-900 dark:text-white">
        {t.storesTitle}
      </h1>

      <p className="mt-2 text-sm text-stone-500 dark:text-gray-400">
        {t.storesPageDescription}
      </p>
    </div>

    <div className="grid items-start gap-6 lg:grid-cols-[240px_minmax(0,1fr)]">
      <aside className="rounded-xl border border-stone-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-900">
        <h2 className="mb-5 font-bold text-gray-900 dark:text-white">
          {t.filters}
        </h2>

        <SearchInput
          value={searchText}
          onInput={setSearchText}
          placeholder={t.storeSearchPlaceholder}
          className="w-full"
        />

        <div className="mt-6">
          <h3 className="mb-2 text-xs font-semibold text-gray-700 dark:text-gray-300">
            {t.department}
          </h3>

          <div className="space-y-1">
            <button
              type="button"
              onClick={() => setSelectedCategoryId("all")}
              className={`flex w-full items-center justify-between rounded-md px-3 py-2 text-sm transition ${
                selectedCategoryId === "all"
                  ? "bg-gray-900 font-semibold text-white dark:bg-white dark:text-gray-900"
                  : "text-gray-700 hover:bg-stone-100 dark:text-gray-300 dark:hover:bg-gray-800"
              }`}
            >
              <span>{t.all}</span>
              <span>{stores.length}</span>
              
            </button>

            {categories.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => setSelectedCategoryId(category.id)}
                className={`flex w-full items-center justify-between rounded-md px-3 py-2 text-sm transition ${
                  String(selectedCategoryId) === String(category.id)
                    ? "bg-gray-900 font-semibold text-white dark:bg-white dark:text-gray-900"
                    : "text-gray-700 hover:bg-stone-100 dark:text-gray-300 dark:hover:bg-gray-800"
                }`}
              >
                <span>{category.name}</span>
                <span className="text-xs opacity-70">
                  {category.storesCount}
                </span>
              </button>
            ))}
          </div>
                  <div className="mt-5">
                    <span>{t.Governorates}</span>
  <select
    id="governorate"
    value={selectedGovernorateId}
    onChange={(event) => setSelectedGovernorateId(event.target.value)}
    className="w-full rounded-lg border border-stone-200 bg-white px-3 py-2 text-sm text-gray-700 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200"
  >
    <option value="all">{t.allGovernorates}</option>

    {governorates.map((governorate) => (
      <option key={governorate.id} value={governorate.id}>
        {governorate.name}
      </option>
    ))}
  </select>
</div>

<div className="mt-5 ">
              <label className="w-full flex justify-between items-center rounded-lg border border-stone-200 bg-white px-3 py-2 text-sm text-gray-700 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200">
  <span>{t.storesWithOffers}</span>
  <input
    type="checkbox"
    checked={onlyWithOffers}
    onChange={(event) => setOnlyWithOffers(event.target.checked)}
    className="h-4 w-4 accent-brand"
  />
</label>
</div>
        </div>
      </aside>

      <section>
        <div className="mb-4 flex items-center justify-between">
  <p className="text-sm text-stone-500 dark:text-gray-400">
    {t.storeResultsCount.replace(
      "{count}",
      String(filteredStores.length)
    )}
  </p>

  <select
    value={sortBy}
    onChange={(event) => setSortBy(event.target.value)}
    className="rounded-lg border border-stone-200 bg-white px-3 py-2 text-sm dark:border-gray-700 dark:bg-gray-900"
  >
    <option value="newest">{t.newest}</option>
    <option value="name">{t.sortByName}</option>
    <option value="products">{t.sortByProducts}</option>
    <option value="offers">{t.sortByOffers}</option>
  </select>
</div>

        {sortedStores.length > 0 ? (
  <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
    {sortedStores.map((store) => (
      <StoreCard key={store.id} store={store} />
    ))}
  </div>
) : (
  <p className="py-10 text-center text-sm text-stone-500 dark:text-gray-400">
    {t.noStoresFound}
  </p>
)}
      </section>
    </div>
  </main>
);
}

export default StoresPage;