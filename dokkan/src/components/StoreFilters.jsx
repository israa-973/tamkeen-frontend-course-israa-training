import SearchInput from "../components/SearchInput";

import { useState } from "react";
import { Link } from "react-router";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import StoreCard from "./StoreCard";

const StoreFilters = ({ categories, stores, t }) => {

  const [searchText, setSearchText] = useState("");

  const [selectedCategoryId, setSelectedCategoryId] = useState("all");

  const matchingStores = stores.filter((store) => {
    const normalizedSearchText = searchText.trim().toLowerCase();
    const normalizedStoreName = store.name.toLowerCase();

    const matchesSearch =
      normalizedStoreName.includes(normalizedSearchText);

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

  <Link
    to="/stores"
    className="flex items-center gap-2 text-sm font-semibold hover:text-brand hover:underline dark:hover:text-primary"
  >
    {t.browseAllStores}
    <ArrowRightIcon className="h-5 w-5 rtl:rotate-180" />
  </Link>
</div>
        
      </div>

      <div className="mt-5 flex gap-2 overflow-x-auto pb-2">
        <button
          type="button"
          onClick={() => setSelectedCategoryId("all")}
          aria-pressed={selectedCategoryId === "all"}
          className={`shrink-0 rounded-lg border px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
            selectedCategoryId === "all"
              ? "border-gray-900 bg-gray-900 text-white dark:border-white dark:bg-white dark:text-gray-900"
              : "border-gray-200 bg-white text-gray-700 hover:bg-gray-100 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200 dark:hover:bg-gray-800"
          }`}
        >
          {t.allStores}
        </button>

        {categories.map((category) => {
          const isSelected = selectedCategoryId === category.id;

          return (
            <button
              key={category.id}
              type="button"
              onClick={() => setSelectedCategoryId(category.id)}
              aria-pressed={isSelected}
              className={`shrink-0 rounded-lg border px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
                isSelected
                  ? "border-gray-900 bg-gray-900 text-white dark:border-white dark:bg-white dark:text-gray-900"
                  : "border-gray-200 bg-white text-gray-700 hover:bg-gray-100 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200 dark:hover:bg-gray-800"
              }`}
            >
              {category.label}
            </button>
          );
        })}
      </div>

      <p className="mt-4 text-sm text-gray-600 dark:text-gray-300">
        {t.storeResultsCount.replace(
          "{count}",
          String(matchingStores.length)
        )}
      </p>

        <div
  id="all-stores"
  className="mt-3 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
>
        {matchingStores.length > 0 ? (
            matchingStores.map((store) => (
  <StoreCard key={store.id} store={store} t={t} />
))
        ) : (
          <p className="col-span-full py-10 text-center text-sm text-gray-600 dark:text-gray-300">
            {t.noStoresFound}
          </p>
        )}
      </div>
    </section>
  );
};

export default StoreFilters;