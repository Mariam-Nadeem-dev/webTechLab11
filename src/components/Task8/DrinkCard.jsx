
import ProductCard from "../Products/ProductCard";

function DrinkCard({
  name,
  price,
  size,
  description,
  available,
  left,
  badgeText,
  image,
  cartKey,
  addToCart,
}) {
  return (
    <ProductCard
      name={name}
      price={price}
      description={description}
      image={image}
      imageAlt={name}
      category={`${size} size`}
      badgeText={badgeText}
      inStock={available}
      left={left}
      cartKey={cartKey}
      addToCart={addToCart}
    />
  );
}

export default DrinkCard;
