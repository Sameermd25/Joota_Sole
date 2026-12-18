
import { Search, Heart, ShoppingBag, Menu } from "lucide-react";

function Header() {
  return (
    <>
      <div className="announcement">
        COMPLIMENTARY DELIVERY ON ORDERS ABOVE ₹999
      </div>

      <header className="site-header">
        <button className="mobile-menu" aria-label="Open menu">
          <Menu size={21} />
        </button>

        <a href="/" className="brand-logo">
          SOLE<span>•</span>SOCIETY<sup>®</sup>
        </a>

        <nav className="main-nav">
          <a href="#shop">SHOP ALL</a>
          <a href="#shop">RUNNING</a>
          <a href="#shop">LIFESTYLE</a>
          <a href="#shop">CLASSICS</a>
        </nav>

        <div className="header-actions">
          <button aria-label="Search"><Search /></button>
          <button aria-label="Wishlist"><Heart /></button>
          <button aria-label="Shopping bag">
            <ShoppingBag />
            <span className="bag-count">0</span>
          </button>
        </div>
      </header>
    </>
  );
}

export default Header;
