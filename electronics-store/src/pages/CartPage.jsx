import { Link } from "react-router";

const CartPage = ({ cart, onChangeQuantity, onRemoveFromCart }) => {
  let total = 0;
  cart.forEach((item) => {
    total = total + item.price * item.quantity;
  });

  if (cart.length === 0) {
    return (
      <main className="container py-5">
        <h1>Cart</h1>
        <p>Your cart is empty.</p>
        <Link to="/products">Continue shopping</Link>
      </main>
    );
  }

  return (
    <main className="container py-5">
      <h1>Cart</h1>

      {cart.map((item) => (
        <div className="d-flex align-items-center gap-3 mb-3" key={item.id}>
          <img src={item.thumbnail} alt={item.title} width="60" />

          <div>
            <h2 className="fs-5">{item.title}</h2>
            <p>Price: ${item.price}</p>

            <button onClick={() => onChangeQuantity(item.id, -1)}>-</button>
            <span className="mx-2">{item.quantity}</span>
            <button onClick={() => onChangeQuantity(item.id, 1)}>+</button>

            <button className="ms-3" onClick={() => onRemoveFromCart(item.id)}>
              Remove
            </button>
          </div>
        </div>
      ))}

      <p>Total: ${total.toFixed(2)}</p>
      <Link to="/products">Continue shopping</Link>
    </main>
  );
};

export default CartPage;