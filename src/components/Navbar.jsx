import { Link, NavLink } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

function Navbar() {
  const { totalItems } = useCart()

  return (
    <header className="navbar">
      <Link to="/" className="logo">ShopEase</Link>
      <nav>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/cart">
          Cart {totalItems > 0 && <span className="badge">{totalItems}</span>}
        </NavLink>
      </nav>
    </header>
  )
}

export default Navbar
