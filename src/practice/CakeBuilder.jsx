
import { useState } from "react";
const sizes = [
  { id: 1, label: "1 Pound", price: 1800 },
  { id: 2, label: "2 Pounds", price: 3400 },
];

const flavours = [
  { name: "Chocolate", color: "#6B382D", frosting: "#A96D57" },
  { name: "Vanilla", color: "#D7B985", frosting: "#F4E5C7" },
  { name: "Red Velvet", color: "#9E263C", frosting: "#F1D6D7" },
];

function CakeBuilder({ addToCart }) {
  const [sizeId, setSizeId] = useState(1);
  const [flavour, setFlavour] = useState("Chocolate");
  const [withMessage, setWithMessage] = useState(false);
  const [message, setMessage] = useState("");
  const [withCandles, setWithCandles] = useState(false);

  const selectedSize = sizes.find((size) => size.id === sizeId);
  const selectedFlavour = flavours.find(
    (item) => item.name === flavour
  );

  const total =
    selectedSize.price +
    (withMessage ? 150 : 0) +
    (withCandles ? 100 : 0);

  function handleAddCake() {
    const cakeId = `custom-cake-${Date.now()}`;

    const cakeDetails = [
      selectedSize.label,
      flavour,
      withMessage && message.trim()
        ? `Message: ${message.trim()}`
        : null,
      withCandles ? "Candles included" : null,
    ]
      .filter(Boolean)
      .join(" | ");

    addToCart(
      {
        id: cakeId,
        cartKey: cakeId,
        name: `Custom ${flavour} Cake`,
        price: total,
        image: "",
        category: cakeDetails,
      },
      1
    );
  }

  return (
    <section className="cake-studio" id="cake-studio">
      <div className="cake-studio-heading">
        <span className="cake-eyebrow">MADE JUST FOR YOU</span>
        <h2>Create Your Dream Cake</h2>
        <p>
          A little sweetness, a little creativity, and a cake
          made exactly the way you like it.
        </p>
      </div>

      <div className="cake-studio-layout">
        <div className="cake-preview-panel">
          <div className="preview-top">
            <span>YOUR CAKE PREVIEW</span>
            <span className="preview-sparkle">✦</span>
          </div>

          <div className="cake-preview">
            <div className="cake-plate" />

            <div
              className={`cake-illustration cake-size-${sizeId}`}
              style={{
                "--cake-color": selectedFlavour.color,
                "--frosting-color": selectedFlavour.frosting,
              }}
            >
              {withCandles && (
                <div className="cake-candles">
                  <span>🕯️</span>
                  {sizeId === 2 && <span>🕯️</span>}
                  {sizeId === 2 && <span>🕯️</span>}
                </div>
              )}

              <div className="cake-top">
                <span className="cake-decoration">✦</span>
                <span className="cake-decoration">♡</span>
                <span className="cake-decoration">✦</span>
              </div>

              <div className="cake-body">
                <div className="cake-frosting" />
                <div className="cake-drips">
                  <span />
                  <span />
                  <span />
                  <span />
                  <span />
                </div>

                <div className="cake-message-preview">
                  {withMessage && message.trim()
                    ? message
                    : "Sweet Moments"}
                </div>
              </div>
            </div>
          </div>

          <div className="preview-caption">
            <strong>{flavour} Cake</strong>
            <span>{selectedSize.label}</span>
          </div>

          <p className="preview-note">
            Your cake will be freshly prepared with your selected
            customizations.
          </p>
        </div>

        <div className="cake-options-panel">
          <div className="cake-step">
            <span className="cake-step-number">01</span>
            <div>
              <h3>Choose Your Cake Size</h3>
              <p>Select the size for your celebration.</p>
            </div>
          </div>

          <div className="cake-size-options">
            {sizes.map((size) => (
              <button
                type="button"
                key={size.id}
                className={
                  sizeId === size.id
                    ? "cake-choice selected"
                    : "cake-choice"
                }
                onClick={() => setSizeId(size.id)}
              >
                <span>{size.label}</span>
                <strong>Rs {size.price.toLocaleString()}</strong>
                {sizeId === size.id && <span>✓</span>}
              </button>
            ))}
          </div>

          <div className="cake-step">
            <span className="cake-step-number">02</span>
            <div>
              <h3>Pick Your Flavour</h3>
              <p>Choose the flavour you love most.</p>
            </div>
          </div>

          <div className="cake-flavour-options">
            {flavours.map((item) => (
              <button
                type="button"
                key={item.name}
                className={
                  flavour === item.name
                    ? "flavour-choice selected"
                    : "flavour-choice"
                }
                onClick={() => setFlavour(item.name)}
              >
                <span
                  className="flavour-swatch"
                  style={{ background: item.color }}
                />
                <span>{item.name}</span>
                {flavour === item.name && <span>✓</span>}
              </button>
            ))}
          </div>

          <div className="cake-step">
            <span className="cake-step-number">03</span>
            <div>
              <h3>Add Special Extras</h3>
              <p>Make your cake even more special.</p>
            </div>
          </div>

          <label className="cake-extra-option">
            <span>
              <strong>Personalized Cake Message</strong>
              <small>Add a short message to your cake.</small>
              <small className="extra-price">+ Rs 150</small>
            </span>

            <input
              type="checkbox"
              checked={withMessage}
              onChange={(event) => {
                setWithMessage(event.target.checked);
                if (!event.target.checked) setMessage("");
              }}
            />
          </label>

          {withMessage && (
            <input
              className="cake-message-input"
              type="text"
              maxLength={35}
              placeholder="e.g. Happy Birthday!"
              value={message}
              onChange={(event) => setMessage(event.target.value)}
            />
          )}

          <label className="cake-extra-option">
            <span>
              <strong>Birthday Candles</strong>
              <small>Add candles to your cake.</small>
              <small className="extra-price">+ Rs 100</small>
            </span>

            <input
              type="checkbox"
              checked={withCandles}
              onChange={(event) =>
                setWithCandles(event.target.checked)
              }
            />
          </label>

          <div className="cake-price-summary">
            <div>
              <span>Base price</span>
              <strong>Rs {selectedSize.price.toLocaleString()}</strong>
            </div>

            {withMessage && (
              <div>
                <span>Message</span>
                <strong>Rs 150</strong>
              </div>
            )}

            {withCandles && (
              <div>
                <span>Candles</span>
                <strong>Rs 100</strong>
              </div>
            )}

            <div className="cake-final-price">
              <span>Total Price</span>
              <strong>Rs {total.toLocaleString()}</strong>
            </div>
          </div>

          <button
            type="button"
            className="add-custom-cake-btn"
            onClick={handleAddCake}
            disabled={withMessage && !message.trim()}
          >
            Add Custom Cake to Box <span>→</span>
          </button>

          {withMessage && !message.trim() && (
            <p className="cake-validation">
              Please enter your cake message or untick the message option.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

export default CakeBuilder;
