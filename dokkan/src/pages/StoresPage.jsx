import { useEffect, useState } from "react";
import { getStores } from "../services/storesApi";
import StoreCard from "../components/StoreCard";
import SearchInput from "../components/SearchInput";
const StoresPage = ({ t }) => {
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchText, setSearchText] = useState("");

  const [sortBy, setSortBy] = useState("newest");
  const [selectedCity, setSelectedCity] = useState("all");

const [selectedCountry, setSelectedCountry] = useState("all");
const countries = [
  ...new Set(stores.map((store) => store.country).filter(Boolean)),
];


  

 useEffect(() => {
  async function loadStores() {
    try {
      setLoading(true);
      setError(null);

      const result = await getStores();

      const storesForPage = result.data.map((vendor) => ({
  id: vendor.id,
  slug: vendor.slug,
  name: vendor.shop_name,
  description: vendor.description,
  logo: vendor.logo,
  productCount: vendor.product_count,
  url: vendor.url,
  city: vendor.city,
  country: vendor.country,
}));

      setStores(storesForPage);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }

  loadStores();
}, []);


const filteredStores = stores.filter((store) => {
  const matchesSearch = store.name
    .toLowerCase()
    .includes(searchText.trim().toLowerCase());

  const matchesCity =
    selectedCity === "all" || store.city === selectedCity;

  const matchesCountry =
    selectedCountry === "all" || store.country === selectedCountry;

  return matchesSearch && matchesCity && matchesCountry;
});


const cities = [
  ...new Set(
    stores
      .map((store) => store.city)
      .filter(Boolean)
  ),
];
  const sortedStores = [...filteredStores].sort((firstStore, secondStore) => {
  if (sortBy === "name") {
    return firstStore.name.localeCompare(secondStore.name);
  }

  return secondStore.id - firstStore.id;
});


  return (
    <section className="mx-auto w-full max-w-7xl">
  <div className="mb-6">
    <p className="text-sm text-stone-500 dark:text-gray-400">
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
<aside className="h-fit rounded-xl border border-stone-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-900">
  <h2 className="mb-4 font-bold text-gray-900 dark:text-white">
    {t.filters}
  </h2>

  <SearchInput
    value={searchText}
    onChange={setSearchText}
    placeholder={t.storeSearchPlaceholder}
    className="w-full"
  />

  <label className="mt-5 block">
    <span className="mb-2 block text-sm font-semibold text-gray-900 dark:text-white">
      {t.city}
    </span>

    <select
      value={selectedCity}
      onChange={(event) => setSelectedCity(event.target.value)}
      className="mt-1 w-full cursor-pointer rounded-lg border border-stone-200 bg-white px-3 py-2.5 text-sm text-gray-900 dark:border-gray-700 dark:bg-gray-950 dark:text-white"
    >
      <option value="all">{t.allCities}</option>

      {cities.map((city) => (
        <option key={city} value={city}>
          {city}
        </option>
      ))}
    </select>
  </label>
  <label className="mt-5 block">
  <span className="mb-2 block text-sm font-semibold text-gray-900 dark:text-white">
    {t.country}
  </span>

  <select
    value={selectedCountry}
    onChange={(event) => setSelectedCountry(event.target.value)}
    className="mt-1 w-full cursor-pointer rounded-lg border border-stone-200 bg-white px-3 py-2.5 text-sm text-gray-900 dark:border-gray-700 dark:bg-gray-950 dark:text-white"
  >
    <option value="all">{t.allCountries}</option>

    {countries.map((country) => (
      <option key={country} value={country}>
        {country}
      </option>
    ))}
  </select>
</label>
</aside>
    <div>
      <div className="mb-4 flex min-h-10 flex-wrap items-center justify-between gap-3">
  <p className="text-sm text-stone-600 dark:text-gray-300">
    {t.storeResultsCount.replace(
      "{count}",
      String(filteredStores.length)
    )}
  </p>

  

  <label className="flex items-center gap-2 text-sm text-stone-600 dark:text-gray-300">
    <span>{t.sortBy}</span>

    <select
      value={sortBy}
      onChange={(event) => setSortBy(event.target.value)}
      className="cursor-pointer rounded-lg border border-stone-200 bg-white px-3 py-2 text-sm text-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
    >
      <option value="newest">{t.newest}</option>
      <option value="name">{t.sortByName}</option>
    </select>
  </label>
</div>

      {loading ? (
        <p className="py-10 text-center text-sm text-stone-600 dark:text-gray-300">
          {t.loadingStores}
        </p>
      ) : error ? (
        <p className="py-10 text-center text-sm text-red-600">
          {error}
        </p>
        ) : sortedStores.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {sortedStores.map((store) => (
  <StoreCard key={store.id} store={store} t={t} />
))}
        </div>
      ) : (
        <p className="py-10 text-center text-sm text-stone-600 dark:text-gray-300">
          {t.noStoresFound}
        </p>
      )}
    </div>
  </div>
</section>
  );
};

export default StoresPage;