import ProductCard from "./ProductCard";

function ProductSection({
  addToCart,
  products = [],
  searchTerm,
  setSearchTerm,
  loading,
  error,
  onRetry,
}) {
  return (
    <section className="product-section" id="shop">
      <h2>Fresh from the Oven</h2>

      <input
  className="bakery-search"
  type="text"
  placeholder="Search your favourite bakery items..."
  value={searchTerm}
  onChange={(e) => setSearchTerm(e.target.value)}
/>

    
{loading && (
  <p className="loading-message">
    {searchTerm.trim() ? "Searching..." : "Loading the menu..."}
  </p>
)}

      {error && (
        <div>
          <p>{error}</p>
          <button onClick={onRetry}>Try again</button>
        </div>
      )}

      {!loading && !error && products.length === 0 && (
        <p className="no-products-message">
  No products match your search.
</p>
      )}

      {!loading && !error && products.length > 0 && (
        <div className="products-row">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              {...product}
              cartKey={`product-${product.id}`}
              addToCart={addToCart}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default ProductSection;