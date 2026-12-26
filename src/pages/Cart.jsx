import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

function Cart() {
  const { cart, changeQuantity, removeFromCart, clearCart, totalPrice } = useCart()

  if (cart.length === 0) {
    return (
      <div className="status">
        <p>Your cart is empty.</p>
        <Link to="/" className="btn">Start shopping</Link>
      </div>
    )
  }

  return (
    <>
      <h1>Your Cart</h1>
      <ul className="cart-list">
        {cart.map(({ id, title, price, thumbnail, quantity }) => (
          <li key={id} className="cart-item">
            <img src={thumbnail} alt={title} />
            <div className="cart-info">
              <Link to={`/product/${id}`}>{title}</Link>
              <p>${price.toFixed(2)} each</p>
            </div>
            <div className="quantity">
              <button aria-label={`Decrease ${title}`} onClick={() => changeQuantity(id, -1)}>−</button>
              <span>{quantity}</span>
              <button aria-label={`Increase ${title}`} onClick={() => changeQuantity(id, 1)}>+</button>
            </div>
            <strong>${(price * quantity).toFixed(2)}</strong>
            <button className="btn danger" onClick={() => removeFromCart(id)}>Remove</button>
          </li>
        ))}
      </ul>
      <div className="summary">
        <h2>Total: ${totalPrice.toFixed(2)}</h2>
        <button className="btn secondary" onClick={clearCart}>Clear cart</button>
        <Link to="/checkout" className="btn">Checkout</Link>
      </div>
    </>
  )
}

export default Cart
