import { Link, useParams } from 'react-router-dom'
import useFetch from '../hooks/useFetch.js'
import { useCart } from '../context/CartContext.jsx'
import { Loader, ErrorMessage } from '../components/Status.jsx'

function ProductDetails() {
  const { id } = useParams()
  const { data: product, loading, error } = useFetch(`https://dummyjson.com/products/${id}`)
  const { cart, addToCart } = useCart()

  if (loading) return <Loader />
  if (error) return <ErrorMessage message={error} />

  const { title, description, price, rating, stock, brand, category, thumbnail, reviews = [] } = product
  const inCart = cart.find((item) => item.id === product.id)

  return (
    <>
      <Link to="/">← Back to products</Link>
      <section className="details">
        <img src={thumbnail} alt={title} />
        <div>
          <h1>{title}</h1>
          <p>{description}</p>
          {brand && <p><strong>Brand:</strong> {brand}</p>}
          <p><strong>Category:</strong> {category}</p>
          <p><strong>Rating:</strong> ★ {rating}</p>
          <p><strong>Stock:</strong> {stock > 0 ? `${stock} available` : 'Out of stock'}</p>
          <p className="price">${price.toFixed(2)}</p>
          <button className="btn" disabled={stock === 0} onClick={() => addToCart(product)}>
            Add to Cart
          </button>
          {inCart && <p>{inCart.quantity} in your cart. <Link to="/cart">View cart</Link></p>}
        </div>
      </section>
      {reviews.length > 0 && (
        <section>
          <h2>Reviews</h2>
          <ul className="reviews">
            {reviews.map(({ reviewerName, comment, rating: stars }, index) => (
              <li key={`${reviewerName}-${index}`}>
                <strong>{reviewerName}</strong> ★ {stars}
                <p>{comment}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  )
}

export default ProductDetails
