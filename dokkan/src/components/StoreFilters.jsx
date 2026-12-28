import { useState } from "react";
import { Link } from "react-router";
import SearchInput from "../components/SearchInput";
import StoreCard from "./StoreCard";

function StoreFilters({ categories, stores, t }) {
  const [searchText, setSearchText] = useState("");
  const [selectedCategoryId, setSelectedCategoryId] = useState("all");

  const matchingStores = stores.filter((store) => {
    const matchesSearch = store.name
      .toLowerCase()
      .includes(searchText.trim().toLowerCase());

    const matchesCategory =
      selectedCategoryId === "all" ||
      store.categoryId === selectedCategoryId;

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

      <div className="mt-5 flex gap-2 overflow-x-auto pb-2">
        <button type="button" onClick={() => setSelectedCategoryId("all")}>
          {t.allStores}
        </button>

        {categories.map((category) => (
          <button
            key={category.id}
            type="button"
            onClick={() => setSelectedCategoryId(category.id)}
          >
            {category.name}
          </button>
        ))}
      </div>

      <p className="mt-4 text-sm text-gray-600 dark:text-gray-300">
        {t.storeResultsCount.replace("{count}", String(matchingStores.length))}
      </p>

      <div className="mt-3 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {matchingStores.length > 0 ? (
          matchingStores.map((store) => (
            <StoreCard key={store.id} store={store} t={t} />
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