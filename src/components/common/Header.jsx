import { Search, Heart, ShoppingBag, Menu } from "lucide-react";

function Header({ bagCount, wishlistCount, onWishlistClick, onSearchClick }) {
  return (
    <>
      <div className="announcement">
        COMPLIMENTARY DELIVERY ON ORDERS ABOVE {"\u20B9"}999
      </div>

      <header className="site-header">
        <button className="mobile-menu" aria-label="Menu">
          <Menu size={21} />
        </button>

        <a href="/" className="brand-logo">
          SOLE<span>{"\u2022"}</span>SOCIETY<sup>{"\u00AE"}</sup>
        </a>

        <nav className="main-nav">
          <a href="#shop">SHOP ALL</a>
          <a href="#shop" onClick={() => window.dispatchEvent(new CustomEvent("category-change", { detail: "RUNNING" }))}>RUNNING</a>
          <a href="#shop" onClick={() => window.dispatchEvent(new CustomEvent("category-change", { detail: "LIFESTYLE" }))}>LIFESTYLE</a>
          <a href="#shop" onClick={() => window.dispatchEvent(new CustomEvent("category-change", { detail: "CLASSICS" }))}>CLASSICS</a>
        </nav>

        <div className="header-actions">
          <button aria-label="Search products" onClick={onSearchClick}>
            <Search />
          </button>

          <button aria-label="Show wishlist" onClick={onWishlistClick}>
            <Heart />
            <span className="bag-count">{wishlistCount}</span>
          </button>

          <button aria-label="Shopping bag">
            <ShoppingBag />
            <span className="bag-count">{bagCount}</span>
          </button>
        </div>
      </header>
    </>
  );
}

export default Header;