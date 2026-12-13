
import Logo from "./Logo";
import NavLinks from "./NavLinks";

function ShopHeader({ cartCount = 0 }) {
  return (
    <header className="shop-header">
      <Logo />
      <NavLinks cartCount={cartCount} />
    </header>
  );
}

export default ShopHeader;
