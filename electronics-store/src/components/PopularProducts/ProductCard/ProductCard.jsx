import { useState } from "react";
import { Link } from "react-router";
import { Button, Card } from "react-bootstrap";
import { CartPlus, Dash, Eye, Heart, HeartFill, Plus, StarFill, Trash} from "react-bootstrap-icons";


const ProductCard = ({
  product,
  onAddToCart,
  cartItem,
  onChangeQuantity,
  onRemoveFromCart,
}) => {
  const [isFavorite, setIsFavorite] = useState(false);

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

  return (
    <Card className="product-card h-100">
      <Button
        type="button"
        className="favorite-button"
        aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
        aria-pressed={isFavorite}
        onClick={() => setIsFavorite(!isFavorite)}
      >
        {isFavorite ? <HeartFill /> : <Heart />}
      </Button>

      <Card.Img
        variant="top"
        src={product.thumbnail}
        alt={product.title}
        className="product-image"
      />

      <Card.Body className="product-card-body">
        <div className="product-info">
          <Card.Title className="product-title">{product.title}</Card.Title>

          <Card.Text className="product-price">${product.price}</Card.Text>

          <div>{renderStars(product.rating)}</div>
        </div>

        <div className="product-actions">
          {cartItem ? (
            <div className="quantity-controls">
              <Button
                type="button"
                className="quantity-button"
                aria-label="Decrease quantity"
                onClick={() => onChangeQuantity(product.id, -1)}
              >
                <Dash />
              </Button>

              <span className="quantity-value">{cartItem.quantity}</span>

              <Button
                type="button"
                className="quantity-button"
                aria-label="Increase quantity"
                onClick={() => onChangeQuantity(product.id, 1)}
              >
                <Plus />
              </Button>

              <Button
                type="button"
                className="quantity-button delete-button"
                aria-label="Remove from cart"
                onClick={() => onRemoveFromCart(product.id)}
              >
                <Trash />
              </Button>
            </div>
          ) : (
            <Button
              type="button"
              className="add-cart-button"
              onClick={() => onAddToCart(product)}
            >
              Add to cart <span className="cart-icon"><CartPlus aria-hidden="true" /></span>
            </Button>
          )}

          <Button
  as={Link}
  to={`/products/${product.id}`}
  className="preview-button"
  aria-label="Preview product"
>
  <Eye />
</Button>
        </div>
      </Card.Body>
    </Card>
  );
};

export default ProductCard;