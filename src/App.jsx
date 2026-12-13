
import { useState } from "react";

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
  const [cartItems, setCartItems] = useState([]);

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
          item.cartKey === cartKey
            ? { ...item, quantity }
            : item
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

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <div className="app">
      <ShopHeader cartCount={cartCount} />

      <main>
        <ProductSection addToCart={addToCart} />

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
