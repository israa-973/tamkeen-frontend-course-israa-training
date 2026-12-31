import { Link } from "react-router";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import { useLanguage } from "../context/LanguageContext";
import { imageURL } from "../services/storesApi";

function StoreCard({ store }) {
  const { t } = useLanguage();
  return (
    <article className="flex h-full flex-col relative overflow-hidden rounded-xl border border-stone-200 bg-white dark:border-gray-700 dark:bg-gray-900">

      <div className="relative">
        {store.cover ? (
          <img
            src={imageURL(store.cover)}
            alt={store.name}
            className="h-40 w-full object-cover"
          />
        ) : (
          <div className="flex h-40 items-center justify-center bg-stone-100 text-3xl font-bold text-brand dark:bg-gray-800">
            {store.name?.charAt(0)}
          </div>
        )}

        {store.offersCount > 0 && (
          <span className="absolute inset-s-3 top-3 z-10 rounded-lg bg-red-500 px-3 py-1 text-xs font-bold text-white">
            {store.offersCount} {t.activeDeals}
          </span>
        )}

        
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center gap-2">
          {store.logo ? (
          <img
            src={imageURL(store.logo)}
            alt={store.name}
            className="bottom-3 inset-s-3 h-14 w-14 rounded-full bg-white object-contain p-1"
          />
        ) : (
          <span
            className="bottom-3 inset-s-3 flex h-14 w-14 items-center text-white justify-center rounded-full text-xl font-bold"
            style={{ backgroundColor: store.primaryColor || "#96603C" }}
          >
            {store.name?.charAt(0)}
          </span>
        )}
         <div>
          <h2 className="font-bold text-gray-900 dark:text-white">
          {store.name}
        </h2>
        {store.categoryName && (
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {store.categoryName}
          </p>
        )}
         </div>
        </div>

        {store.description && (
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
            {store.description}
          </p>
        )}

        <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">
          {t.storeProductsCount.replace(
            "{count}",
            String(store.productCount ?? 0)
          )}
        </p>

        {store.slug && (
          <Link
            to={`/stores/${store.slug}`}
            className="mt-4 flex items-center text-sm font-bold text-dark dark:text-white hover:text-brand hover:underline dark:hover:text-primary"
          >
            {t.visitStore}
            <ArrowRightIcon className="ms-2 h-4 w-4 rtl:rotate-180" />
          </Link>
        )}
      </div>

      <div
        className="h-1 mt-auto flex items-center"
        style={{ backgroundColor: store.primaryColor || "#96603C" }}
      />
    </article>
  );
}

export default StoreCard;