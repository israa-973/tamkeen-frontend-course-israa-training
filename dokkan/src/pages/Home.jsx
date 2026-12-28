import Hero from "../components/Hero";
import Features from '../components/Features'
import Departments from '../components/Departments'
import Deals from '../components/Deals'
import PromoBanners from '../components/PromoBanners'
import HowItWorks from "../components/HowItWorks"
import StoreFilters from "../components/StoreFilters";

import { useCart } from "../context/CartContext";

// images
import sweetsImage from '../assets/images/sweetsImage.png'
import Backpack from '../assets/images/Backpack.png'
import Cinnamon from '../assets/images/Cinnamon.png'
import ClassicCottonShirt from '../assets/images/ClassicCottonShirt.png'
import Jeans from '../assets/images/Jeans.png'
import LeatherWallet from '../assets/images/LeatherWallet.png'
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
} from "../services/storesApi";


const Home = ({ t, language, dir }) => {
  const { addToCart, removeFromCart, getCartQuantity } = useCart();

  const [categories, setCategories] = useState([]);
  const [stores, setStores] = useState([]);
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
      title: t.featureCashTitle,
      description: t.featureCashText,
      icon: TagIcon,
    },
    {
      title: t.featureDeliveryTitle,
      description: t.featureDeliveryText,
      icon: TruckIcon,
    },
    {
      title: t.featureStoresTitle,
      description: t.featureStoresText,
      icon: ShieldCheckIcon,
    },
    {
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
  products={[
    {
      id: "cotton-shirt",
      image: ClassicCottonShirt,
      store: t.storeAlAwael,
      name: t.productCottonShirt,
      price: '120.00',
      oldPrice: '200.00',
      rating: 0,
      reviewCount: 0,
      badge: t.specialOffer,
      soldOut: t.soldOut,
    },
    {
      id: "leather-wallet",
      image: LeatherWallet,
      store: t.storeLama,
      name: t.productLeatherWallet,
      price: '49.50',
      oldPrice: '55.00',
      rating: 4.5,
      reviewCount: 2,
      badge: `10% ${t.off}`,
      soldOut: false,
    },
    {
      id: "backpack",
      image: Backpack,
      store: t.storeLama,
      name: t.productBackpack,
      price: '89.00',
      oldPrice: '110.00',
      rating: 4,
      reviewCount: 2,
      badge: t.specialOffer,
      soldOut: false,
    },
    {
      id: "jeans",
      image: Jeans,
      store: t.storeLama,
      name: t.productJeans,
      price: '80.75',
      oldPrice: '95.00',
      rating: 4,
      reviewCount: 2,
      badge: `15% ${t.off}`,
      soldOut: false,
    },
    {
      id: "cinnamon-sweet",
      image: Cinnamon,
      store: t.storeNoura,
      name: t.productCinnamon,
      price: '21.00',
      oldPrice: '26.00',
      rating: 4.5,
      reviewCount: 2,
      badge: t.specialOffer,
      soldOut: false,
    },
    {
      id: "sweet",
      image: sweetsImage,
      store: t.storeNoura,
      name: t.Sweets,
      price: '24.00',
      oldPrice: '28.00',
      rating: 4.5,
      reviewCount: 2,
      badge: t.specialOffer,
      soldOut: false,
    },
  ]}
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

<StoreFilters
  categories={categories}
  stores={stores}
  t={t}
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
