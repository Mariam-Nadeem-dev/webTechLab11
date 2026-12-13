
import { useState, useEffect } from "react";

import ShopHeader from "./components/Layout/ShopHeader";
import ProductSection from "./components/Products/ProductSection";
import CafeDrinksPage from "./components/Task8/CafeDrinksPage";
import ReviewSection from "./components/Reviews/ReviewSection";
import Cart from "./components/Cart.jsx";
import OrderInfo from "./components/Order/OrderInfo";
import Footer from "./components/Layout/Footer";
import CakeBuilder from "./practice/CakeBuilder";
import FAQ from "./practice/FAQ";

function App() {
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem("bakeBoxCart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [tries, setTries] = useState(0);

  // Load bakery products from practice API
  useEffect(() => {
    setLoading(true);
    setError("");

   const apiUrl = `https://api.gutech.example/products?search=${encodeURIComponent(searchTerm)}`;

    fetch(apiUrl)
      .then((res) => {
       if (!res.ok) {
  throw new Error(`Server Error: ${res.status}`);
}

        return res.json();
      })
      .then((data) => {
        setProducts(data);
      })
      .catch((error) => {
  setError(error.message);
})
      .finally(() => {
        setLoading(false);
      });
  }, [searchTerm, tries]);

  // Save cart in localStorage
  useEffect(() => {
    localStorage.setItem("bakeBoxCart", JSON.stringify(cartItems));
  }, [cartItems]);

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Update browser tab title
  useEffect(() => {
    document.title =
      cartCount === 0 ? "Bake Box" : `Bake Box (${cartCount})`;
  }, [cartCount]);

  function addToCart(product, quantity) {
    setCartItems((currentCart) => {
      const existingProduct = currentCart.find(
        (item) => item.id === product.id
      );

      if (existingProduct) {
        return currentCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }

      return [...currentCart, { ...product, quantity }];
    });
  }

  function updateCartQuantity(cartKey, quantity) {
    setCartItems((currentCart) =>
      currentCart
        .map((item) =>
          item.cartKey === cartKey ? { ...item, quantity } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function removeFromCart(cartKey) {
    setCartItems((currentCart) =>
      currentCart.filter((item) => item.cartKey !== cartKey)
    );
  }

  function clearCart() {
    setCartItems([]);
  }

  return (
    <div className="app">
      <ShopHeader cartCount={cartCount} />

      <main>
        <ProductSection
          addToCart={addToCart}
          products={products}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          loading={loading}
          error={error}
          onRetry={() => {
            setTries((current) => current + 1);
          }}
        />

        <CakeBuilder addToCart={addToCart} />

        <CafeDrinksPage addToCart={addToCart} />

        <ReviewSection />

        <FAQ />

        <Cart
          cartItems={cartItems}
          removeFromCart={removeFromCart}
          updateCartQuantity={updateCartQuantity}
          clearCart={clearCart}
        />

        <OrderInfo />
      </main>

      <Footer />
    </div>
  );
}

export default App;
