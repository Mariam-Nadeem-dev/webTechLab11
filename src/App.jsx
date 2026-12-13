
import { useState, useEffect } from "react";

import CourseFinder from "./practice/CourseFinder";
import CampusEvents from "./practice/CampusEvents";
import StudySessionTracker from "./practice/StudySessionTracker";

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
  const [currentPage, setCurrentPage] = useState("bakebox");

  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem("bakeBoxCart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [tries, setTries] = useState(0);

  // Load bakery products
  useEffect(() => {
    if (currentPage !== "bakebox") return;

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
  }, [searchTerm, tries, currentPage]);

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
    if (currentPage === "courses") {
      document.title = "Course Finder";
    } else if (currentPage === "events") {
      document.title = "Campus Events";
    } else if (currentPage === "study") {
      document.title = "Study & Goal Tracker";
    } else {
      document.title =
        cartCount === 0 ? "Bake Box" : `Bake Box (${cartCount})`;
    }
  }, [cartCount, currentPage]);

  // Add product to cart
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

  // Update cart quantity
  function updateCartQuantity(cartKey, quantity) {
    setCartItems((currentCart) =>
      currentCart
        .map((item) =>
          item.cartKey === cartKey ? { ...item, quantity } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  // Remove product from cart
  function removeFromCart(cartKey) {
    setCartItems((currentCart) =>
      currentCart.filter((item) => item.cartKey !== cartKey)
    );
  }

  // Clear cart
  function clearCart() {
    setCartItems([]);
  }

  return (
    <div className="app">

      {/* Page Navigation */}
      <div className="page-switcher">

        <button
          className={currentPage === "bakebox" ? "active-page" : ""}
          onClick={() => setCurrentPage("bakebox")}
        >
          Bake Box
        </button>

        <button
          className={currentPage === "courses" ? "active-page" : ""}
          onClick={() => setCurrentPage("courses")}
        >
          Course Finder
        </button>

        <button
          className={currentPage === "events" ? "active-page" : ""}
          onClick={() => setCurrentPage("events")}
        >
          Campus Events
        </button>

        <button
          className={currentPage === "study" ? "active-page" : ""}
          onClick={() => setCurrentPage("study")}
        >
          Study Tracker
        </button>

      </div>

      {/* Bake Box Page */}
      {currentPage === "bakebox" ? (
        <>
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
        </>
      ) : currentPage === "courses" ? (

        /* Course Finder Page */
        <CourseFinder />

      ) : currentPage === "events" ? (

        /* Campus Events Page */
        <CampusEvents />

      ) : currentPage === "study" ? (

        /* Study & Goal Tracker Page */
        <StudySessionTracker />

      ) : null}

    </div>
  );
}

export default App;
