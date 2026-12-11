import { Button } from "react-bootstrap";
import { Dash, Plus, Trash } from "react-bootstrap-icons";

const Cart = ({ cart, onRemoveFromCart, onChangeQuantity }) => {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="cart-list">
      <h3 className="h5 mb-2">Cart ({totalQuantity})</h3>

      {cart.length === 0 ? (
        <p className="mb-0">Your cart is empty.</p>
      ) : (
        <>
          {cart.map((item) => (
            <div className="cart-item" key={item.id}>
              <img
                className="cart-item-image"
                src={item.thumbnail}
                alt={item.title}
              />

              <div className="cart-item-info">
                <p className="cart-item-title">{item.title}</p>
                <p className="cart-item-price">
                  ${(item.price * item.quantity).toFixed(2)}
                </p>
              </div>

              <div className="cart-item-controls">
                <Button
                  type="button"
                  variant="outline-secondary"
                  size="sm"
                  aria-label="Decrease quantity"
                  onClick={() => onChangeQuantity(item.id, -1)}
                >
                  <Dash />
                </Button>

                <span className="cart-item-quantity">{item.quantity}</span>

                <Button
                  type="button"
                  variant="outline-secondary"
                  size="sm"
                  aria-label="Increase quantity"
                  onClick={() => onChangeQuantity(item.id, 1)}
                >
                  <Plus />
                </Button>

                <Button
                  type="button"
                  variant="outline-danger"
                  size="sm"
                  aria-label="Remove from cart"
                  onClick={() => onRemoveFromCart(item.id)}
                >
                  <Trash />
                </Button>
              </div>
            </div>
          ))}

          <div className="cart-total">
            <span>Total</span>
            <strong>${total.toFixed(2)}</strong>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;