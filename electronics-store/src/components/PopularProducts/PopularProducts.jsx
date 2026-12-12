import { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import ProductCard from './ProductCard/ProductCard';

import "swiper/css";
import "swiper/css/pagination";

import {
  Alert,
  Button,
  Col,
  Container,
  Dropdown,
  Row,
  Spinner,
} from "react-bootstrap";


import Cart from "./ProductCard/Cart";
import "./PopularProducts.css";

const categories = [
  { name: "Laptops", value: "laptops" },
  { name: "Smartphones", value: "smartphones" },
  { name: "Tablets", value: "tablets" },
];

const PopularProducts = ({
  cart,
  onAddToCart,
  onChangeQuantity,
  onRemoveFromCart,
}) => {
  const [products, setProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [category, setCategory] = useState("laptops");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignore = false;

    setLoading(true);
    setError(null);

    fetch(`https://dummyjson.com/products/category/${category}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to load products");
        }

        return response.json();
      })
      .then((data) => {
        if (!Array.isArray(data.products)) {
          throw new Error("Products data is not an array");
        }

        if (!ignore) {
          setProducts(data.products);
        }
      })
      .catch((err) => {
        if (!ignore) {
          setError(err.message);
        }
      })
      .finally(() => {
        if (!ignore) {
          setLoading(false);
        }
      });

    return () => {
      ignore = true;
    };
  }, [category]);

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

  const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);

  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(searchQuery.trim().toLowerCase())
  );

  const productPages = [];

  for (let i = 0; i < filteredProducts.length; i += 8) {
    productPages.push(filteredProducts.slice(i, i + 8));
  }

  return (
    <Container className="py-4">
     <Row className="align-items-center g-3 mb-4">
  <Col xs={12} lg={4}>
    <h2 className="section-title mb-0">Popular products</h2>
  </Col>

  <Col xs={12} lg={8}>
    <div className="categories-bar">
      <div className="categories-list">
        {categories.map((item) => (
          <Button
            key={item.value}
            type="button"
            className={`btns-categories ${
              category === item.value ? "active" : ""
            }`}
            onClick={() => setCategory(item.value)}
          >
            {item.name}
          </Button>
        ))}
      </div>

      <Dropdown autoClose="outside" align="end">
        <Dropdown.Toggle className="cart-toggle" id="cart-dropdown">
          Cart ({totalQuantity})
        </Dropdown.Toggle>

        <Dropdown.Menu className="cart-dropdown-menu p-3">
          <Cart
  cart={cart}
  onRemoveFromCart={onRemoveFromCart}
  onChangeQuantity={onChangeQuantity}
/>
        </Dropdown.Menu>
      </Dropdown>
    </div>
  </Col>
</Row>

      <input
        type="text"
        placeholder="Search products..."
        value={searchQuery}
        onChange={(event) => setSearchQuery(event.target.value)}
        className="form-control mb-4"
      />

      {error && <Alert variant="danger">Error: {error}</Alert>}

      {loading && (
        <div className="text-center my-4">
          <Spinner animation="border" role="status" />
          <p className="mt-2">Loading products...</p>
        </div>
      )}

      {!loading && !error && filteredProducts.length === 0 && (
        <p>No products found.</p>
      )}

      {!loading && !error && (
        <Swiper
          key={`${category}-${searchQuery}`}
          className="popular-swiper"
          modules={[Pagination]}
          pagination={{ clickable: true }}
          spaceBetween={16}
          slidesPerView={1}
        >
          {productPages.map((page, index) => (
            <SwiperSlide key={index}>
              <Row xs={1} sm={2} lg={4} className="g-4 pb-5">
                {page.map((product) => (
                  <Col key={product.id}>
                    <ProductCard
  product={product}
  onAddToCart={onAddToCart}
  cartItem={cart.find((item) => item.id === product.id)}
  onChangeQuantity={onChangeQuantity}
  onRemoveFromCart={onRemoveFromCart}
/>
                  </Col>
                ))}
              </Row>
            </SwiperSlide>
          ))}
        </Swiper>
      )}
    </Container>
  );
};

export default PopularProducts;