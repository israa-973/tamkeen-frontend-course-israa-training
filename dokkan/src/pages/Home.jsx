import Hero from "../components/Hero";
import Features from '../components/Features'
import Departments from '../components/Departments'
import Deals from '../components/Deals'
import Newest from "../components/Newest";
import PromoBanners from '../components/PromoBanners'
import HowItWorks from "../components/HowItWorks"
import StoreFilters from "../components/StoreFilters";
import { useLanguage } from "../context/LanguageContext";
import { ShoppingCartIcon } from "@heroicons/react/24/outline";

import { useEffect, useState } from "react";

import {
  getStores,
  getCategories,
  getProducts,
} from "../services/storesApi";


const Home = () => {
  const { t, language } = useLanguage();

  const [categories, setCategories] = useState([]);
  const [stores, setStores] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
useEffect(() => {

  setLoading(true);
  setError(null);

  getStores(language)
    .then((data) => {


setStores(data);
    })
    .catch((err) => {
      console.error("Stores request failed:", err);
      setError(err.message);
    })
    .finally(() => {
      setLoading(false);
    });
}, [language]);

useEffect(() => {
  getCategories(language)
    .then((data) => {
      setCategories(data);
    })
    .catch((err) => {
      console.error("Categories request failed:", err);
    });
}, [language]);

useEffect(() => {
  getProducts(language)
    .then((result) => {
      setProducts(
  result.filter((product) => product.hasOffer || product.stock === 0)
);
    })
    .catch((error) => {
      console.error("Products request failed:", error);
    });
}, [language]);


const departmentItems = categories.slice(0, 4).map((category) => ({
  title: category.name,
  count: category.storesCount,
  image: category.cover,
  icon: ShoppingCartIcon,
}));

if (loading) {
   return <p className="mx-auto max-w-7xl py-10">{t.loadingStores}</p>;
}
if (error) {
   return <p className="mx-auto max-w-7xl py-10 text-red-600">{error}</p>;
}

  return (<>
    <Hero />
<Features />
<Departments items={departmentItems} />

<Deals
  title={t.dealsTitle}
  description={t.dealsDescription}
  products={products.filter((product) => product.hasOffer)}
/>

<StoreFilters
  categories={categories}
  stores={stores}
/>

<Newest
  title={t.newProductsTitle}
  description={t.newProductsDescription}
  products={products}
/>

<PromoBanners />

<HowItWorks />
  </>
  );
};

export default Home;
