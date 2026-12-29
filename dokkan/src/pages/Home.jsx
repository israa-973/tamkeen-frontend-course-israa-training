import Hero from "../components/Hero";
import Features from '../components/Features'
import Departments from '../components/Departments'
import Deals from '../components/Deals'
import Newest from "../components/Newest";
import PromoBanners from '../components/PromoBanners'
import HowItWorks from "../components/HowItWorks"
import StoreFilters from "../components/StoreFilters";

import { useCart } from "../context/CartContext";

// images
import familyBannerImage from '../assets/images/familyBannerImage.png'
import sellerBannerImage from '../assets/images/sellerBannerImage.png'

import {
  TagIcon,
  TruckIcon,
  ShieldCheckIcon,
  TicketIcon,
  ShoppingCartIcon,
} from '@heroicons/react/24/outline'

import { useEffect, useState } from "react";

import {
  getStores,
  getCategories,
  getProducts,
} from "../services/storesApi";


const Home = ({ t, language, dir }) => {
  const { addToCart, removeFromCart, getCartQuantity } = useCart();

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

const storesForFilters = data.map((store) => ({
  id: store.id,
  name: store.name,
  description: store.description,
  logo: store.logo
    ? `https://dokkan-back.tamkeen-dev.com${store.logo}`
    : null,
  cover: store.cover
    ? `https://dokkan-back.tamkeen-dev.com${store.cover}`
    : null,
  productCount: store.productsCount,
  offersCount: store.offersCount,
  slug: store.slug,
  categoryId: store.categoryId,
  categoryName: store.category?.name,
  primaryColor: store.primaryColor,
  city: store.city,
}));

setStores(storesForFilters);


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
      console.log("استجابة المنتجات:", result);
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
  image: category.cover
    ? `https://dokkan-back.tamkeen-dev.com${category.cover}`
    : null,
  icon: ShoppingCartIcon,
}));


  return (<>
    <Hero
      eyebrow={t.heroEyebrow}
      title={t.heroTitle}
      description={t.heroDescription}
      dealsButton={t.dealsButton}
      storesButton={t.storesButton}
      searchPlaceholder={t.searchPlaceholder}
      stats={[
        { value: 5, label: t.statsStores },
        { value: 45, label: t.statsProducts },
        { value: 20, label: t.statsDeals },
      ]}
    />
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
  ]}
/>
<Departments
  title={t.departmentsTitle}
  linkLabel={t.departmentsLink}
  countLabel={t.storesLabel}
  items={departmentItems}
/>

<Deals
  title={t.dealsTitle}
  description={t.dealsDescription}
  dir={dir}
  t={t}
  addToCart={addToCart}
  removeFromCart={removeFromCart}
  getCartQuantity={getCartQuantity}
  products={products.filter((product) => product.hasOffer)}
/>

<StoreFilters
  categories={categories}
  stores={stores}
  t={t}
/>

<Newest
  title={t.newProductsTitle}
  description={t.newProductsDescription}
  dir={dir}
  t={t}
  addToCart={addToCart}
  removeFromCart={removeFromCart}
  getCartQuantity={getCartQuantity}
  products={products}
/>

<PromoBanners
  familyDesc={t.familyBannerDesc}
  familyTitle={t.familyBannerTitle}
  familyText={t.familyBannerText}
  familyButton={t.familyBannerButton}
  familyImage={familyBannerImage}
  sellerDesc={t.sellerBannerDesc}
  sellerTitle={t.sellerBannerTitle}
  sellerText={t.sellerBannerText}
  sellerButton={t.sellerBannerButton}
  sellerImage={sellerBannerImage}
/>

<HowItWorks
  eyebrow={t.howItWorksEyebrow}
  title={t.howItWorksTitle}
  steps={[
    {
      title: t.stepOneTitle,
      description: t.stepOneText,
    },
    {
      title: t.stepTwoTitle,
      description: t.stepTwoText,
    },
    {
      title: t.stepThreeTitle,
      description: t.stepThreeText,
    },
  ]}
/>
  </>
  );
};

export default Home;
