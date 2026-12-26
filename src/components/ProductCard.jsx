import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

function ProductCard({ product }) {
  const { id, title, price, thumbnail, rating } = product
  const { addToCart } = useCart()

  return (
    <article className="card">
      <Link to={`/product/${id}`}>
        <img src={thumbnail} alt={title} loading="lazy" />
        <h3>{title}</h3>
      </Link>
      <p className="rating">★ {rating.toFixed(1)}</p>
      <p className="price">${price.toFixed(2)}</p>
      <button className="btn" onClick={() => addToCart(product)}>Add to Cart</button>
    </article>
  )
}

export default ProductCard
