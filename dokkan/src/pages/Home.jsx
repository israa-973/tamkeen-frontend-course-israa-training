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
  PuzzlePieceIcon,
  ShoppingCartIcon,
  SparklesIcon,
} from '@heroicons/react/24/outline'

import { useEffect, useState } from "react";
import { getStores, getStoreDetails } from "../services/storesApi";

const Home = ({ t, dir }) => {
  const { addToCart, removeFromCart, getCartQuantity } = useCart();

  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
 useEffect(() => {
  console.log("useEffect started");

  getStores()
  .then((data) => {
  const storesForFilters = data.data.map((vendor) => ({
  id: vendor.id,
  name: vendor.shop_name,
  description: vendor.description,
  logo: vendor.logo,
  productCount: vendor.product_count,
  url: vendor.url,
}));

  getStoreDetails("app-review-test-shop")
  .then((data) => {
    console.log("Vendor details:", data);
  })
  .catch((error) => {
    console.error("Vendor details request failed:", error);
  });

  console.log("First vendor:", data.data[0]);

  setStores(storesForFilters);
})
 
    .catch((err) => {
      console.error("Stores request failed:", err);
      setError(err.message);
    })
    .finally(() => {
      console.log("Request finished");
      setLoading(false);
    });
}, []);


    const categories = [
  { id: "sweets", label: t.deptSweets },
  { id: "toys", label: t.deptToys },
  { id: "electronics", label: t.deptElec },
  { id: "grocery", label: t.deptGrocery },
  { id: "health", label: t.deptHealth },
  { id: "food", label: t.deptFood },
  { id: "clothes", label: t.deptClothes },
];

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
  items={[
    { title: t.deptToys, count: 0, icon: PuzzlePieceIcon },
    { title: t.deptHealth, count: 0, icon: SparklesIcon },
    { title: t.deptSweets, count: 1, image: sweetsImage },
    { title: t.deptGrocery, count: 0, icon: ShoppingCartIcon },
  ]}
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
