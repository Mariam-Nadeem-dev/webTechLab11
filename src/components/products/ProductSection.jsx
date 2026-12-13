
import ProductCard from "./ProductCard";
import { products } from "../data/products.js";

function ProductSection({ addToCart }) {
  return (
    <section className="product-section" id="shop">
      <h2>Fresh from the Oven</h2>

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
    </section>
  );
}

export default ProductSection;
