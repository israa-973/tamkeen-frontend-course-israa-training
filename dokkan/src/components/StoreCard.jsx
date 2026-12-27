import {
  ArrowRightIcon,
  CubeIcon,
  MapPinIcon,
} from "@heroicons/react/24/outline";
import { Link } from "react-router";


const StoreCard = ({ store, t }) => {
  const firstLetter = store.name?.charAt(0) || "?";

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-stone-200 bg-white shadow-sm transition-shadow hover:shadow-md dark:border-gray-700 dark:bg-gray-900">
      {/* Store visual */}
      <div className="flex h-40 items-center justify-center overflow-hidden bg-stone-100 dark:bg-gray-800">
        {store.logo ? (
          <img
            src={store.logo}
            alt={store.name}
            className="h-full w-full object-contain p-6"
          />
        ) : (
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand text-xl font-bold text-white">
            {firstLetter}
          </span>
        )}
      </div>

      {/* Store information */}
      <div className="flex flex-1 flex-col p-4">
        <h2 className="font-bold text-gray-900 dark:text-white">
          {store.name}
        </h2>

        {store.description && (
          <p className="mt-2 line-clamp-2 min-h-12 text-sm leading-6 text-gray-600 dark:text-gray-300">
            {store.description}
          </p>
        )}

        <p className="mt-3 flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400">
          <CubeIcon className="h-4 w-4 shrink-0" />
          {t.storeProductsCount.replace(
            "{count}",
            String(store.productCount ?? 0)
          )}
        </p>
        {(store.city || store.country) && (
  <p className="mt-2 flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400">
    <MapPinIcon className="h-4 w-4 shrink-0" />
    {[store.city, store.country].filter(Boolean).join(", ")}
  </p>
)}

        {store.url && (
          <Link
  to={`/stores/${store.slug}`}
  className="mt-auto flex items-center gap-1 pt-4 text-sm font-bold text-gray-900 hover:text-brand dark:text-white dark:hover:text-primary"
>
  {t.visitStore}
  <ArrowRightIcon className="h-4 w-4 rtl:rotate-180" />
</Link>
        )}
      </div>

      {/* Brand accent like the reference cards */}
      <div className="h-1 bg-brand" />
    </article>
  );
};

export default StoreCard;