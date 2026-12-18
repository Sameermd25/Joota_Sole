
import { Search, Heart, ShoppingBag, Menu } from "lucide-react";

function Header({
  bagCount = 0,
  wishlistCount = 0,
  onWishlistClick,
  onSearchClick,
  onBagClick,
}) {
  return (
    <>
      <div className="announcement">
        COMPLIMENTARY DELIVERY ON ORDERS ABOVE ₹999
      </div>

      <header className="site-header">
        <button className="mobile-menu" aria-label="Menu">
          <Menu size={21} />
        </button>

        <a href="/" className="brand-logo">
          SOLE<span>•</span>SOCIETY<sup>®</sup>
        </a>

        <nav className="main-nav">
          <a href="#shop">SHOP ALL</a>

          <a
            href="#shop"
            onClick={() =>
              window.dispatchEvent(
                new CustomEvent("category-change", {
                  detail: "RUNNING",
                })
              )
            }
          >
            RUNNING
          </a>

          <a
            href="#shop"
            onClick={() =>
              window.dispatchEvent(
                new CustomEvent("category-change", {
                  detail: "LIFESTYLE",
                })
              )
            }
          >
            LIFESTYLE
          </a>

          <a
            href="#shop"
            onClick={() =>
              window.dispatchEvent(
                new CustomEvent("category-change", {
                  detail: "CLASSICS",
                })
              )
            }
          >
            CLASSICS
          </a>
        </nav>

        <div className="header-actions">
          <button
            aria-label="Search products"
            onClick={onSearchClick}
          >
            <Search />
          </button>

          <button
            aria-label="Show wishlist"
            onClick={onWishlistClick}
          >
            <Heart />
            <span className="bag-count">{wishlistCount}</span>
          </button>

          <button
            aria-label="Open shopping bag"
            onClick={onBagClick}
          >
            <ShoppingBag />
            <span className="bag-count">{bagCount}</span>
          </button>
        </div>
      </header>
    </>
  );
}

export default Header;
