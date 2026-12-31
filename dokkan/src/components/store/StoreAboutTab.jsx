import { useLanguage } from "../../context/LanguageContext";

const StoreAboutTab = ({ store }) => {
  const { t } = useLanguage();

  return (
    <section className="mx-auto grid w-full max-w-7xl gap-6 py-8 lg:grid-cols-[minmax(0,2fr)_minmax(280px,1fr)]">
      <article className="rounded-2xl border border-stone-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-900">
        <p className="text-sm font-semibold text-brand dark:text-primary">
          {t.aboutStore}
        </p>

        <h2 className="mt-2 text-2xl font-bold text-gray-900 dark:text-white">
          {t.aboutTitle.replace("{name}", store.shop_name)}
        </h2>

        <p className="mt-4 whitespace-pre-line leading-7 text-stone-600 dark:text-gray-300">
          {store.description || t.noStoreDescription}
        </p>
      </article>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
        <article className="rounded-2xl border border-stone-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-900">
          <h3 className="font-bold text-gray-900 dark:text-white">
            {t.storeInformation}
          </h3>

          <dl className="mt-4 space-y-4">
            <div className="flex items-center justify-between gap-4">
              <dt className="text-sm text-stone-500 dark:text-gray-400">
                {t.storeName}
              </dt>
              <dd className="text-sm font-semibold text-gray-900 dark:text-white">
                {store.shop_name}
              </dd>
            </div>

            <div className="flex items-center justify-between gap-4">
              <dt className="text-sm text-stone-500 dark:text-gray-400">
                {t.products}
              </dt>
              <dd className="text-sm font-semibold text-gray-900 dark:text-white">
                {store.products?.length ?? store.product_count ?? 0}
              </dd>
            </div>

            {(store.city || store.country) && (
              <div className="flex items-center justify-between gap-4">
                <dt className="text-sm text-stone-500 dark:text-gray-400">
                  {t.location}
                </dt>
                <dd className="text-sm font-semibold text-gray-900 dark:text-white">
                  {[store.city, store.country].filter(Boolean).join(", ")}
                </dd>
              </div>
            )}

            <div className="flex items-center justify-between gap-4">
              <dt className="text-sm text-stone-500 dark:text-gray-400">
                {t.verification}
              </dt>
              <dd className="text-sm font-semibold text-gray-900 dark:text-white">
                {store.is_verified ? t.verified : t.notVerified}
              </dd>
            </div>
          </dl>
        </article>
      </div>
    </section>
  );
};

export default StoreAboutTab;
