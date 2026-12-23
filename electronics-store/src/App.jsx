import { useState, useEffect } from 'react';
import { Link, Route, Routes } from "react-router";
import Header from './components/Header/Header';
import HeroSection from './components/HeroSection/HeroSection';
import CategorySlider from './components/CategorySlider/CategorySlider';
import PopularProducts from './components/PopularProducts/PopularProducts';
import LaptopBanner from './components/LaptopBanner/LaptopBanner';
import FeaturedDeals from './components/FeaturedDeals/FeaturedDeals';
import FeaturesBar from './components/FeaturesBar/FeaturesBar';
import Testimonials from './components/Testimonials/Testimonials';
import BrandSlider from './components/BrandSlider/BrandSlider';
import LatestNews from "./components/LatestNews/LatestNews";
import Footer from "./components/Footer/Footer";
import ProductsPage from "./pages/ProductsPage";
import ProductDetailsPage from "./pages/ProductDetailsPage";
import CartPage from "./pages/CartPage";


function App() {
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });



  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const handleAddToCart = (product) => {
    setCart((currentCart) => {
      const productExists = currentCart.some((item) => item.id === product.id);

      if (productExists) {
        return currentCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...currentCart, { ...product, quantity: 1 }];
    });
  };

  const handleRemoveFromCart = (productId) => {
    setCart((currentCart) =>
      currentCart.filter((item) => item.id !== productId)
    );
  };

  const handleChangeQuantity = (productId, change) => {
    setCart((currentCart) =>
      currentCart
        .map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity + change }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  return (
    <>
      <Header />

      <nav className="container d-flex gap-3 py-3">
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/cart">Cart ({cart.length})</Link>
      </nav>

      <Routes>
        <Route
          path="/"
          element={
            <>
              <HeroSection />
              <CategorySlider />

              <PopularProducts
                cart={cart}
                onAddToCart={handleAddToCart}
                onChangeQuantity={handleChangeQuantity}
                onRemoveFromCart={handleRemoveFromCart}
              />

              <LaptopBanner />

              <FeaturedDeals
                cart={cart}
                onAddToCart={handleAddToCart}
                onChangeQuantity={handleChangeQuantity}
                onRemoveFromCart={handleRemoveFromCart}
              />

              <FeaturesBar />
              <Testimonials />
              <BrandSlider />
              <LatestNews />
            </>
          }
        />

        <Route
          path="/products"
          element={
            <ProductsPage
              cart={cart}
              onAddToCart={handleAddToCart}
              onChangeQuantity={handleChangeQuantity}
              onRemoveFromCart={handleRemoveFromCart}
            />
          }
        />

        <Route
          path="/products/:id"
          element={<ProductDetailsPage onAddToCart={handleAddToCart} />}
        />

        <Route
          path="/cart" element={<CartPage
            cart={cart}
            onChangeQuantity={handleChangeQuantity}
            onRemoveFromCart={handleRemoveFromCart}
          />
          }
        />
      </Routes>

      <Footer />
    </>
  );
}

export default App;