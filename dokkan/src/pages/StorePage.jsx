import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { getStoreDetails } from "../services/storesApi";
import Features from "../components/Features";
import Deals from "../components/Deals";
import StoreInfo from "../components/StoreInfo";

import { useCart } from "../context/CartContext";

import {
  TagIcon,
  TruckIcon,
  ShieldCheckIcon,
  TicketIcon,
  PhoneIcon,
  ChatBubbleLeftIcon,
  EnvelopeIcon,
  MapPinIcon,
  ClockIcon,
} from "@heroicons/react/24/outline";


const StorePage = ({ t , products, dir}) => {
  const { slug } = useParams();
  const [store, setStore] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
const [activeTab, setActiveTab] = useState("home");
const { addToCart, removeFromCart, getCartQuantity } = useCart();

const [productSearch, setProductSearch] = useState("");
const [selectedCategory, setSelectedCategory] = useState("all");
const [discountedOnly, setDiscountedOnly] = useState(false);
const [minPrice, setMinPrice] = useState("");
const [maxPrice, setMaxPrice] = useState("");
const [minRating, setMinRating] = useState(0);
const [productSort, setProductSort] = useState("newest");
const [ascending, setAscending] = useState(false);


  useEffect(() => {
    async function loadStore() {
      try {
        setLoading(true);
        setError(null);


        const result = await getStoreDetails(slug);
setStore(result.data);
      } catch (requestError) {
        setError(requestError.message);
      } finally {
        setLoading(false);
      }
    }

    loadStore();
  }, [slug]);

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
              src={store.logo}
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
  {["home", "products", "about", "contact"].map((tab) => {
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
    
  {activeTab === "home" && (
    <>
    <p className="text-gray-600 dark:text-gray-300">
      {store.description || t.noStoresFound}
    </p>
      <Features
  items={[
  {
    id: "cash",
    title: t.featureCashTitle,
    description: t.featureCashText,
    icon: TagIcon,
  },
  {
    id: "delivery",
    title: t.featureDeliveryTitle,
    description: t.featureDeliveryText,
    icon: TruckIcon,
  },
  {
    id: "stores",
    title: t.featureStoresTitle,
    description: t.featureStoresText,
    icon: ShieldCheckIcon,
  },
  {
    id: "offers",
    title: t.featureOffersTitle,
    description: t.featureOffersText,
    icon: TicketIcon,
  },
]} />

<Deals
  title={t.storeDeals}
  description={t.storeDealsDescription}
  products={store.products ?? []}
  dir={dir}
  t={t}
  addToCart={addToCart}
  removeFromCart={removeFromCart}
  getCartQuantity={getCartQuantity}
/>

<StoreInfo store={store} t={t} />
  </>
  )}


{activeTab === "products" && (
  <section className="py-10 text-center text-sm text-stone-600 dark:text-gray-300">
    {store.products?.length > 0 ? (
      <div>
        {/* سنعرض بطاقات المنتجات هنا عندما تتوفر */}
      </div>
    ) : (
      <p>{t.noProducts}</p>
    )}
  </section>
)}

  {activeTab === "products" && (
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
)}

  {activeTab === "about" && (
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
)}

  {activeTab === "contact" && (
  <section className="mx-auto w-full max-w-7xl py-8">
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div>
        <p className="text-xs font-bold uppercase tracking-wide text-brand dark:text-primary">
          {t.contact}
        </p>
        <h2 className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">
          {t.contactDetails}
        </h2>
      </div>

      <p className="text-sm text-stone-500 dark:text-gray-400">
        {t.contactIntro}
      </p>
    </div>

    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {[
        { id: "phone", label: t.phone, Icon: PhoneIcon },
        { id: "whatsapp", label: t.whatsapp, Icon: ChatBubbleLeftIcon },
        { id: "email", label: t.email, Icon: EnvelopeIcon },
        { id: "address", label: t.address, Icon: MapPinIcon },
        { id: "hours", label: t.openingHours, Icon: ClockIcon },
      ].map(({ id, label, Icon }) => (
        <article
          key={id}
          className="min-h-48 rounded-xl border border-stone-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-900"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand/10 text-brand dark:text-primary">
            <Icon className="h-5 w-5" />
          </span>

          <h3 className="mt-4 text-sm text-stone-500 dark:text-gray-400">
            {label}
          </h3>

          {/* نضيف قيمة التواصل هنا لاحقاً */}
        </article>
      ))}
    </div>
  </section>
)}

</div>
      </div>
    </section>
  );
};

export default StorePage;