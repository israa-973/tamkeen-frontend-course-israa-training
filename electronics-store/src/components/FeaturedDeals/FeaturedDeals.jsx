import { useEffect, useState } from "react";
import { Link } from "react-router";
import { Button, Col, Container, Row } from "react-bootstrap";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import { StarFill, Cart, Eye, Trash, Plus, Dash } from "react-bootstrap-icons";
import "./FeaturedDeals.css";


const FeaturedDeals = ({
  cart,
  onAddToCart,
  onChangeQuantity,
  onRemoveFromCart,
}) => {
  const [products, setProducts] = useState([]);
  const [timeLeft, setTimeLeft] = useState(2 * 24 * 60 * 60);
  useEffect(() => {
    fetch("https://dummyjson.com/products/category/mobile-accessories?limit=4")
      .then((response) => response.json())
      .then((data) => setProducts(data.products));
  }, []);
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((current) => (current > 0 ? current - 1 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const countdown = [
    Math.floor(timeLeft / 86400),
    Math.floor((timeLeft % 86400) / 3600),
    Math.floor((timeLeft % 3600) / 60),
    timeLeft % 60,
  ];

  const bigProducts = products.slice(0, 2);
  const smallProducts = products.slice(2, 4);

  const renderStars = (rating) => {
    const filledStars = Math.round(rating);

    return (
      <span aria-label={`Rating: ${rating} out of 5`}>
        {[1, 2, 3, 4, 5].map((star) => (
          <StarFill
            key={star}
            color={star <= filledStars ? "#EDA415" : "#d5d5d5"}
          />
        ))}
      </span>
    );
  };

  const renderActions = (product) => {
  const cartItem = cart.find((item) => item.id === product.id);

  return (
    <div className="featured-actions">
      {cartItem ? (
        <div className="featured-quantity-controls">
          <Button
            type="button"
            aria-label="Decrease quantity"
            onClick={() => onChangeQuantity(product.id, -1)}
          >
            <Dash />
          </Button>

          <span>{cartItem.quantity}</span>

          <Button
            type="button"
            aria-label="Increase quantity"
            onClick={() => onChangeQuantity(product.id, 1)}
          >
            <Plus />
          </Button>

          <Button
            type="button"
            aria-label="Remove from cart"
            onClick={() => onRemoveFromCart(product.id)}
          >
            <Trash />
          </Button>
        </div>
      ) : (
        <Button
          type="button"
          className="featured-add-button"
          onClick={() => onAddToCart(product)}
        >
          Add to cart
          <span className="featured-cart-icon">
            <Cart />
          </span>
        </Button>
      )}

      <Button
  as={Link}
  to={`/products/${product.id}`}
  className="featured-preview-button d-flex align-items-center justify-content-center"
  aria-label="Preview product"
>
  <Eye />
</Button>
    </div>
  );
};

  return (
    <Container className="py-4">
      <Row className="g-3">
        <Col lg={8}>
          <Swiper
            className="featured-swiper"
            modules={[Pagination]}
            pagination={{ clickable: true }}
          >
            {bigProducts.map((product) => (
              <SwiperSlide key={product.id}>
                <div className="featured-main-card">
                  <img
                    className="featured-main-image"
                    src={product.thumbnail}
                    alt={product.title}
                  />

                  <div className="featured-product-info">
                    <h3>{product.title}</h3>
                    <p>${product.price}</p>
                    <div>{renderStars(product.rating)}</div>
                    <div className="featured-countdown">
                      {countdown.map((number, index) => (
                        <span className="featured-countdown-circle" key={index}>
                          {String(number).padStart(2, "0")}
                        </span>
                      ))}
                    </div>
                  
                      {renderActions(product)}

                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </Col>

        <Col lg={4} className="featured-small-column">
          {smallProducts.map((product) => (
            <div className="featured-small-card" key={product.id}>
              <img
                className="featured-small-image"
                src={product.thumbnail}
                alt={product.title}
              />

              <div className="featured-product-info">
                <h4>{product.title}</h4>
                <p>${product.price}</p>
                 <div>{renderStars(product.rating)}</div>
{renderActions(product)}
              </div>
            </div>
          ))}
        </Col>
      </Row>
    </Container>
  );
};

export default FeaturedDeals;