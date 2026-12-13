
import { useState } from "react";
import Badge from "./Badge";

function ProductCard({
  name,
  price,
  description,
  image,
  imageAlt,
  category,
  badgeText,
  inStock,
  left,
  cartKey,
  addToCart,
}) {
  const [qty, setQty] = useState(1);
  const [soldOut, setSoldOut] = useState(!inStock);
  const [showDetails, setShowDetails] = useState(false);
  const [liked, setLiked] = useState(false);

  const available = !soldOut && left > 0;
  const lineTotal = price * qty;

  const stockText = available
    ? `${left} left in stock`
    : "Out of stock";

  const increaseQty = () => {
    setQty((currentQty) => Math.min(left, currentQty + 1));
  };

  const decreaseQty = () => {
    setQty((currentQty) => Math.max(1, currentQty - 1));
  };

  return (
    <article className={`product-card ${available ? "available" : "sold-out"}`}>
      <div className="image-container">
        <img
          src={image}
          alt={imageAlt || name}
          className="product-image"
        />

        <Badge text={!available ? "Sold out" : badgeText} />
      </div>

      <div className="product-content">
        {category && (
          <p className="product-category">{category}</p>
        )}

        <h3>{name}</h3>

        <p className="price">Rs {price}</p>

        <p className={available ? "in-stock" : "out-of-stock"}>
          {stockText}
        </p>

        {available && (
          <>
            <div className="quantity-control">
              <button
                className="quantity-btn"
                onClick={decreaseQty}
                disabled={qty <= 1}
                aria-label={`Decrease ${name} quantity`}
              >
                −
              </button>

              <span>Qty: {qty}</span>

              <button
                className="quantity-btn"
                onClick={increaseQty}
                disabled={qty >= left}
                aria-label={`Increase ${name} quantity`}
              >
                +
              </button>
            </div>

            <p className="line-total">
              Line total: Rs {lineTotal}
            </p>

            <button
              className="add-to-box-btn"
              onClick={() =>
                addToCart?.(
                  {
                    id: cartKey,
                    cartKey,
                    name,
                    price,
                    image,
                    category,
                  },
                  qty
                )
              }
            >
              Add to Box · Rs {lineTotal}
            </button>
          </>
        )}

        <button
          className="stock-toggle-btn"
          onClick={() => setSoldOut((current) => !current)}
        >
          {soldOut ? "Back in stock" : "Mark as sold out"}
        </button>

        <button
          className="details-btn"
          onClick={() => setShowDetails((current) => !current)}
        >
          {showDetails ? "Hide details" : "Show details"}
        </button>

        {showDetails && (
          <p className="product-description">{description}</p>
        )}

        <button
          className={`like-btn ${liked ? "liked" : ""}`}
          onClick={() => setLiked((current) => !current)}
          aria-pressed={liked}
        >
          {liked ? "♥ Liked" : "♡ Like"}
        </button>

        {available && left < 5 && (
          <p className="low-stock">
            Only {left} left!
          </p>
        )}
      </div>
    </article>
  );
}

export default ProductCard;
