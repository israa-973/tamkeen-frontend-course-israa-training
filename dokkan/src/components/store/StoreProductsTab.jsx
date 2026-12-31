import { useState } from "react";
import { useLanguage } from "../../context/LanguageContext";

const StoreProductsTab = ({ store }) => {
  const { t } = useLanguage();

  const [productSearch, setProductSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [discountedOnly, setDiscountedOnly] = useState(false);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [minRating, setMinRating] = useState(0);
  const [productSort, setProductSort] = useState("newest");
  const [ascending, setAscending] = useState(false);

  if (!store.products?.length) {
    return (
      <section className="py-10 text-center text-sm text-stone-600 dark:text-gray-300">
        <p>{t.noProducts}</p>
      </section>
    );
  }

  return (
    <section className="py-8">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wide text-brand dark:text-primary">
            {t.fullRange}
          </p>
          <h2 className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">
            {t.allProducts}
          </h2>
        </div>

        <p className="text-sm text-stone-500 dark:text-gray-400">
          {t.productCountLabel.replace(
            "{count}",
            String(store.products?.length ?? 0)
          )}
        </p>
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-[250px_minmax(0,1fr)]">
        <aside className="rounded-xl border border-stone-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-900">
          <h3 className="mb-5 font-bold text-gray-900 dark:text-white">
            {t.filters}
          </h3>

          <input
            type="search"
            value={productSearch}
            onChange={(event) => setProductSearch(event.target.value)}
            placeholder={t.searchProducts}
            aria-label={t.searchProducts}
            className="w-full rounded-lg border border-stone-200 bg-white px-3 py-2 text-sm text-gray-900 outline-none placeholder:text-stone-400 dark:border-gray-700 dark:bg-gray-950 dark:text-white"
          />

          <fieldset className="mt-6">
            <legend className="mb-3 text-sm font-semibold text-gray-900 dark:text-white">
              {t.category}
            </legend>

            {[
              ["all", t.all],
              ["sandwiches", t.categorySandwiches],
              ["mainDishes", t.categoryMainDishes],
              ["salads", t.categorySalads],
              ["drinks", t.categoryDrinks],
            ].map(([value, label]) => (
              <label
                key={value}
                className="flex cursor-pointer items-center gap-3 py-2 text-sm text-gray-700 dark:text-gray-300"
              >
                <input
                  type="radio"
                  name="product-category"
                  value={value}
                  checked={selectedCategory === value}
                  onChange={() => setSelectedCategory(value)}
                  className="accent-brand"
                />
                <span>{label}</span>
              </label>
            ))}
          </fieldset>

          <label className="mt-5 flex cursor-pointer items-center justify-between rounded-lg border border-stone-200 px-3 py-3 text-sm font-semibold text-gray-900 dark:border-gray-700 dark:text-white">
            <span>{t.discountedOnly}</span>
            <input
              type="checkbox"
              checked={discountedOnly}
              onChange={(event) => setDiscountedOnly(event.target.checked)}
              className="accent-brand"
            />
          </label>

          <fieldset className="mt-6">
            <legend className="mb-3 text-sm font-semibold text-gray-900 dark:text-white">
              {t.price}
            </legend>

            <div className="grid grid-cols-2 gap-3">
              <label className="text-xs text-stone-500 dark:text-gray-400">
                {t.from}
                <input
                  type="number"
                  min="0"
                  value={minPrice}
                  onChange={(event) => setMinPrice(event.target.value)}
                  className="mt-1 w-full rounded-lg border border-stone-200 bg-white px-3 py-2 text-sm text-gray-900 dark:border-gray-700 dark:bg-gray-950 dark:text-white"
                />
              </label>

              <label className="text-xs text-stone-500 dark:text-gray-400">
                {t.to}
                <input
                  type="number"
                  min="0"
                  value={maxPrice}
                  onChange={(event) => setMaxPrice(event.target.value)}
                  className="mt-1 w-full rounded-lg border border-stone-200 bg-white px-3 py-2 text-sm text-gray-900 dark:border-gray-700 dark:bg-gray-950 dark:text-white"
                />
              </label>
            </div>
          </fieldset>

          <fieldset className="mt-6">
            <legend className="mb-3 text-sm font-semibold text-gray-900 dark:text-white">
              {t.rating}
            </legend>

            {[0, 1, 2, 3, 4, 5].map((rating) => (
              <label
                key={rating}
                className="flex cursor-pointer items-center gap-3 py-2 text-sm text-gray-700 dark:text-gray-300"
              >
                <input
                  type="radio"
                  name="product-rating"
                  checked={minRating === rating}
                  onChange={() => setMinRating(rating)}
                  className="accent-brand"
                />
                <span>
                  {rating === 0 ? t.all : `${"★".repeat(rating)}${"☆".repeat(5 - rating)}`}
                </span>
                {rating > 0 && (
                  <span className="ms-auto text-xs text-stone-500">
                    {t.andUp}
                  </span>
                )}
              </label>
            ))}
          </fieldset>
        </aside>

        <div>
          <div className="mb-4 flex flex-wrap items-center justify-end gap-3">
            <label className="flex items-center gap-2 text-sm text-stone-600 dark:text-gray-300">
              <span>{t.sortBy}</span>
              <select
                value={productSort}
                onChange={(event) => setProductSort(event.target.value)}
                className="rounded-lg border border-stone-200 bg-white px-3 py-2 text-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
              >
                <option value="newest">{t.newest}</option>
              </select>
            </label>

            <button
              type="button"
              onClick={() => setAscending((current) => !current)}
              className="rounded-lg border border-stone-200 px-3 py-2 text-sm text-gray-700 dark:border-gray-700 dark:text-gray-300"
            >
              {ascending ? t.ascending : t.descending}
            </button>
          </div>

          <div className="grid min-h-64 place-items-center rounded-xl border border-dashed border-stone-300 text-sm text-stone-500 dark:border-gray-700 dark:text-gray-400">
            {t.noProducts}
          </div>
        </div>
      </div>
    </section>
  );
};

export default StoreProductsTab;
