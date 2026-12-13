
function NavLinks({ cartCount = 0 }) {
  return (
    <nav className="nav-links">
      <a href="#shop">Shop</a>

      <a href="#cake-studio">Custom Cake</a>

      <a href="#reviews">Reviews</a>

      <a href="#faq">FAQ</a>

      <a href="#cart" className="cart-nav-link">
        My Box
        <span className="cart-count">{cartCount}</span>
      </a>

      <a href="#order">Order</a>

      <a href="#footer">Visit us</a>
    </nav>
  );
}

export default NavLinks;
