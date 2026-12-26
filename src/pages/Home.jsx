import { useState } from 'react'
import useFetch from '../hooks/useFetch.js'
import Filters from '../components/Filters.jsx'
import ProductCard from '../components/ProductCard.jsx'
import { Loader, ErrorMessage } from '../components/Status.jsx'

const API_URL = 'https://dummyjson.com/products?limit=100'
const initialFilters = { search: '', category: 'all', sort: 'default' }

const sorters = {
  low: (a, b) => a.price - b.price,
  high: (a, b) => b.price - a.price,
  rating: (a, b) => b.rating - a.rating,
}

function Home() {
  const { data, loading, error } = useFetch(API_URL)
  const [filters, setFilters] = useState(initialFilters)

  if (loading) return <Loader />
  if (error) return <ErrorMessage message={error} />

  const { products } = data
  const { search, category, sort } = filters
  const categories = [...new Set(products.map((product) => product.category))]

  const visible = products.filter((product) => {
    const matchesSearch = product.title.toLowerCase().includes(search.trim().toLowerCase())
    const matchesCategory = category === 'all' || product.category === category
    return matchesSearch && matchesCategory
  })
  const sorted = sorters[sort] ? [...visible].sort(sorters[sort]) : visible

  const updateFilter = (name, value) => setFilters((current) => ({ ...current, [name]: value }))

  return (
    <>
      <h1>Our Products</h1>
      <Filters
        filters={filters}
        categories={categories}
        onChange={updateFilter}
        onReset={() => setFilters(initialFilters)}
      />
      {sorted.length === 0 ? (
        <p className="status">No products match your search.</p>
      ) : (
        <div className="grid">
          {sorted.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </>
  )
}

export default Home
