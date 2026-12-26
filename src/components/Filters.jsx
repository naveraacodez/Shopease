// Controlled inputs: values come from the parent's state
function Filters({ filters, categories, onChange, onReset }) {
  const { search, category, sort } = filters

  const handleChange = (event) => {
    const { name, value } = event.target
    onChange(name, value)
  }

  return (
    <form className="filters" onSubmit={(event) => event.preventDefault()}>
      <input
        type="search"
        name="search"
        placeholder="Search products..."
        aria-label="Search products"
        value={search}
        onChange={handleChange}
      />
      <select name="category" aria-label="Category" value={category} onChange={handleChange}>
        <option value="all">All categories</option>
        {categories.map((name) => (
          <option key={name} value={name}>{name.replaceAll('-', ' ')}</option>
        ))}
      </select>
      <select name="sort" aria-label="Sort by" value={sort} onChange={handleChange}>
        <option value="default">Sort: Default</option>
        <option value="low">Price: Low to High</option>
        <option value="high">Price: High to Low</option>
        <option value="rating">Top Rated</option>
      </select>
      <button type="button" className="btn secondary" onClick={onReset}>Reset</button>
    </form>
  )
}

export default Filters
