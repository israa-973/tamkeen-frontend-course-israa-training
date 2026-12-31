import { useLanguage } from "../context/LanguageContext";

const StoreInfo = ({ store }) => {
  const { t } = useLanguage();

  return (
    <section className="mx-auto mt-8 grid max-w-7xl gap-4 md:grid-cols-2">
      <article className="rounded-xl border border-stone-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-900">
  <h2 className="text-lg font-bold text-gray-900 dark:text-white">
    {t.aboutStore}
  </h2>

  <p className="mt-3 text-sm leading-6 text-stone-600 dark:text-gray-300">
    {store.description || t.noStoreDescription}
  </p>
</article>
      <article className="rounded-xl border border-stone-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-900">
  <h2 className="text-lg font-bold text-gray-900 dark:text-white">
    {t.contactStore}
  </h2>

  {store.url ? (
    <a
      href={store.url}
      target="_blank"
      rel="noreferrer"
      className="mt-3 inline-flex text-sm font-semibold text-brand hover:underline dark:text-primary"
    >
      {t.visitStore}
    </a>
  ) : (
    <p className="mt-3 text-sm text-stone-600 dark:text-gray-300">
      {t.noContactInfo}
    </p>
  )}
</article>
    </section>
  );
};

export default StoreInfo;