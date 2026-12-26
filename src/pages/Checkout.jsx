import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

const emptyForm = { name: '', email: '', address: '' }

const validate = ({ name, email, address }) => {
  const errors = {}
  if (!name.trim()) errors.name = 'Name is required'
  if (!/^\S+@\S+\.\S+$/.test(email)) errors.email = 'Enter a valid email'
  if (address.trim().length < 10) errors.address = 'Address must be at least 10 characters'
  return errors
}

function Checkout() {
  const { cart, totalPrice, clearCart } = useCart()
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [placed, setPlaced] = useState(false)

  if (placed) {
    return (
      <div className="status">
        <h1>Thank you, {form.name}!</h1>
        <p>Your demo order has been placed. No payment was taken.</p>
        <Link to="/" className="btn">Continue shopping</Link>
      </div>
    )
  }

  if (cart.length === 0) return <Navigate to="/cart" replace />

  const handleChange = ({ target: { name, value } }) => setForm({ ...form, [name]: value })

  const handleSubmit = (event) => {
    event.preventDefault()
    const found = validate(form)
    setErrors(found)
    if (Object.keys(found).length === 0) {
      setPlaced(true)
      clearCart()
    }
  }

  return (
    <form className="checkout" onSubmit={handleSubmit} noValidate>
      <h1>Checkout</h1>
      <p>Order total: <strong>${totalPrice.toFixed(2)}</strong> (demo only)</p>
      <label>
        Full name
        <input name="name" value={form.name} onChange={handleChange} />
        {errors.name && <span className="field-error">{errors.name}</span>}
      </label>
      <label>
        Email
        <input name="email" type="email" value={form.email} onChange={handleChange} />
        {errors.email && <span className="field-error">{errors.email}</span>}
      </label>
      <label>
        Delivery address
        <textarea name="address" rows="3" value={form.address} onChange={handleChange} />
        {errors.address && <span className="field-error">{errors.address}</span>}
      </label>
      <button type="submit" className="btn">Place order</button>
    </form>
  )
}

export default Checkout
