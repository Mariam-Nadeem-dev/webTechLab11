
function Cart({
  cartItems = [],
  removeFromCart,
  updateCartQuantity,
  clearCart,
}) {
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const delivery = subtotal === 0 || subtotal >= 3000 ? 0 : 100;
  const total = subtotal + delivery;

  return (
    <section className="cart-section" id="cart">
      <h2>My Box</h2>

      <p className="cart-intro">
        Your freshly picked bakery treats, all in one place.
      </p>

      {cartItems.length > 0 ? (
        <>
          <div className="cart-items">
            {cartItems.map((item) => (
              <article className="cart-item" key={item.cartKey}>
                {item.image && (
                  <img
                    className="cart-item-image"
                    src={item.image}
                    alt={item.name}
                  />
                )}

                <div className="cart-item-info">
                  <h3>{item.name}</h3>

                  {item.category && <p>{item.category}</p>}

                  <p>Rs {item.price} each</p>

                  <div className="cart-quantity-control">
                    <button
                      type="button"
                      onClick={() =>
                        updateCartQuantity(
                          item.cartKey,
                          item.quantity - 1
                        )
                      }
                      aria-label={`Remove one ${item.name}`}
                    >
                      −
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      type="button"
                      onClick={() =>
                        updateCartQuantity(
                          item.cartKey,
                          item.quantity + 1
                        )
                      }
                      aria-label={`Add one ${item.name}`}
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="cart-item-end">
                  <strong>
                    Rs {item.price * item.quantity}
                  </strong>

                  <button
                    type="button"
                    className="remove-cart-item"
                    onClick={() => removeFromCart(item.cartKey)}
                  >
                    Remove
                  </button>
                </div>
              </article>
            ))}
          </div>

          <div className="cart-summary">
            <p>
              <span>Subtotal</span>
              <strong>Rs {subtotal}</strong>
            </p>

            <p>
              <span>Delivery</span>
              <strong>
                {delivery === 0 ? "Free" : `Rs ${delivery}`}
              </strong>
            </p>

            {subtotal > 0 && subtotal < 3000 && (
              <p className="delivery-note">
                Add Rs {3000 - subtotal} more for free delivery.
              </p>
            )}

            <h3>
              <span>Grand Total</span>
              <strong>Rs {total}</strong>
            </h3>

            <button
              type="button"
              className="clear-cart-btn"
              onClick={clearCart}
            >
              Clear My Box
            </button>
          </div>
        </>
      ) : (
        <div className="empty-cart">
          <span className="empty-cart-icon">♡</span>

          <h3>Your box is waiting for something yummy!</h3>

          <p>
            Choose your favourite bakes and drinks to get started.
          </p>

          <a href="#shop">Explore the bakery</a>
        </div>
      )}
    </section>
  );
}

export default Cart;
