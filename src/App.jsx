import { useEffect, useMemo, useState } from "react";
import Header from "./components/common/Header";
import Footer from "./components/common/Footer";
import ProductCard from "./components/products/ProductCard";
import products from "./data/products";
import { ArrowDown, ArrowRight, X } from "lucide-react";
import "./App.css";

const PAGE_SIZE = 8;
const categories = ["ALL SNEAKERS", "RUNNING", "LIFESTYLE", "CLASSICS"];
const sizes = [6, 7, 8, 9, 10, 11];

function App() {
  const [category, setCategory] = useState("ALL SNEAKERS");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("featured");
  const [page, setPage] = useState(1);
  const [wishlist, setWishlist] = useState([]);
  const [bag, setBag] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState(null);
  const [showWishlist, setShowWishlist] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const handleCategoryChange = (event) => {
      setCategory(event.detail);
      setShowWishlist(false);
      setPage(1);
    };

    window.addEventListener("category-change", handleCategoryChange);
    return () => window.removeEventListener("category-change", handleCategoryChange);
  }, []);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (category !== "ALL SNEAKERS") {
      result = result.filter((p) => p.category === category);
    }

    if (showWishlist) {
      result = result.filter((p) => wishlist.includes(p.id));
    }

    if (search.trim()) {
      const query = search.toLowerCase();
      result = result.filter((p) =>
        `${p.brand} ${p.name} ${p.category} ${p.color}`
          .toLowerCase()
          .includes(query)
      );
    }

    if (sort === "price-low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sort === "price-high") {
      result.sort((a, b) => b.price - a.price);
    } else if (sort === "discount") {
      result.sort(
        (a, b) =>
          (b.mrp - b.price) / b.mrp - (a.mrp - a.price) / a.mrp
      );
    }

    return result;
  }, [category, search, sort, showWishlist, wishlist]);

  const totalPages = Math.ceil(filteredProducts.length / PAGE_SIZE);
  const visibleProducts = filteredProducts.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE
  );

  const bagCount = bag.reduce((total, item) => total + item.quantity, 0);

  function toggleWishlist(id) {
    setWishlist((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  }

  function addToBag() {
    if (!selectedSize) return;

    setBag((current) => {
      const existing = current.find(
        (item) =>
          item.product.id === selectedProduct.id &&
          item.size === selectedSize
      );

      if (existing) {
        return current.map((item) =>
          item.product.id === selectedProduct.id &&
          item.size === selectedSize
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [
        ...current,
        {
          product: selectedProduct,
          size: selectedSize,
          quantity: 1,
        },
      ];
    });

    setMessage(`${selectedProduct.name} added to your bag!`);
    setSelectedProduct(null);
    setSelectedSize(null);
  }

  function changeCategory(value) {
    setCategory(value);
    setShowWishlist(false);
    setPage(1);
  }

  function handleSearch(value) {
    setSearch(value);
    setPage(1);
  }

  function handleSort(value) {
    setSort(value);
    setPage(1);
  }

  function openSearch() {
    document.getElementById("product-search")?.focus();
    document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div className="app">
      <Header
        bagCount={bagCount}
        wishlistCount={wishlist.length}
        onWishlistClick={() => {
          setShowWishlist((value) => !value);
          setCategory("ALL SNEAKERS");
          setPage(1);
          document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" });
        }}
        onSearchClick={openSearch}
      />

      <main>
        <section className="hero-section">
          <div className="hero-content">
            <span className="eyebrow">THE ART OF EVERYDAY MOVEMENT</span>
            <h1>
              FIND YOUR
              <br />
              <span>SOLE.</span>
              <br />
              OWN YOUR
              <br />
              STORY.
            </h1>
            <p>
              More than sneakers. A statement of identity,
              culture and everything in between.
            </p>
            <a href="#shop" className="primary-button">
              EXPLORE THE COLLECTION <ArrowRight size={17} />
            </a>
          </div>

          <div className="hero-visual">
            <img
              src="https://images.unsplash.com/photo-1552346154-21d32810aba3?w=1200"
              alt="Featured sneaker collection"
            />
            <div className="hero-caption">
              <span>01 / THE NEW STANDARD</span>
              <span>EST. 2026</span>
            </div>
          </div>

          <div className="hero-scroll">
            <ArrowDown size={15} /> SCROLL TO DISCOVER
          </div>
        </section>

        <section className="category-strip">
          <span>RUN THE CITY</span>
          <span>{"\u2723"}</span>
          <span>LIVE THE CULTURE</span>
          <span>{"\u2723"}</span>
          <span>STAY ORIGINAL</span>
          <span>{"\u2723"}</span>
          <span>MOVE DIFFERENT</span>
        </section>

        <section className="collection-section" id="shop">
          <div className="section-heading">
            <div>
              <span className="eyebrow">HANDPICKED FOR YOU</span>
              <h2>THE GOOD STUFF<span>.</span></h2>
              <p>Footwear worth stepping out for.</p>
            </div>
            <span className="product-total">
              {filteredProducts.length} PRODUCTS
            </span>
          </div>

          <div className="catalogue-toolbar">
            <input
              id="product-search"
              type="search"
              placeholder="Search sneakers, brands, colours..."
              value={search}
              onChange={(e) => handleSearch(e.target.value)}
            />

            <select value={sort} onChange={(e) => handleSort(e.target.value)}>
              <option value="featured">Sort: Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="discount">Biggest Discount</option>
            </select>
          </div>

          <div className="category-pills">
            {categories.map((item) => (
              <button
                key={item}
                className={category === item && !showWishlist ? "active" : ""}
                onClick={() => changeCategory(item)}
              >
                {item}
              </button>
            ))}
            <button
              className={showWishlist ? "active" : ""}
              onClick={() => {
                setShowWishlist(true);
                setCategory("ALL SNEAKERS");
                setPage(1);
              }}
            >
              MY WISHLIST
            </button>
          </div>

          {showWishlist && (
            <p className="catalogue-label">YOUR WISHLIST</p>
          )}

          {visibleProducts.length > 0 ? (
            <div className="product-grid">
              {visibleProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  isWishlisted={wishlist.includes(product.id)}
                  onWishlist={toggleWishlist}
                  onQuickAdd={setSelectedProduct}
                />
              ))}
            </div>
          ) : (
            <div className="empty-results">
              <h3>No sneakers found.</h3>
              <p>Try another search or explore all our sneakers.</p>
              <button
                className="primary-button"
                onClick={() => {
                  handleSearch("");
                  changeCategory("ALL SNEAKERS");
                  setShowWishlist(false);
                }}
              >
                CLEAR FILTERS
              </button>
            </div>
          )}

          {totalPages > 1 && (
            <div className="pagination">
              <button
                disabled={page === 1}
                onClick={() => setPage((p) => p - 1)}
              >
                PREVIOUS
              </button>

              <span>
                PAGE {page} OF {totalPages}
              </span>

              <button
                disabled={page === totalPages}
                onClick={() => setPage((p) => p + 1)}
              >
                NEXT
              </button>
            </div>
          )}
        </section>

        <section className="culture-banner">
          <span className="eyebrow">NOT JUST FOOTWEAR. IT'S A MINDSET.</span>
          <h2>WALK YOUR<br />OWN WAY.</h2>
          <a href="#shop" className="light-button">
            FIND YOUR PAIR <ArrowRight size={17} />
          </a>
        </section>
      </main>

      <Footer />

      {message && (
        <div className="toast-message">
          {message}
          <button onClick={() => setMessage("")} aria-label="Dismiss">
            <X size={16} />
          </button>
        </div>
      )}

      {selectedProduct && (
        <div
          className="modal-backdrop"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="size-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setSelectedProduct(null)}
              aria-label="Close"
            >
              <X />
            </button>

            <span className="eyebrow">QUICK ADD</span>
            <h2>{selectedProduct.name}</h2>
            <p>{selectedProduct.brand} · {selectedProduct.color}</p>
            <strong>
              {`\u20B9${selectedProduct.price.toLocaleString("en-IN")}`}
            </strong>

            <h4>SELECT YOUR SIZE (UK)</h4>
            <div className="size-options">
              {sizes.map((size) => (
                <button
                  key={size}
                  className={selectedSize === size ? "selected" : ""}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>

            <button
              className="add-to-bag-button"
              disabled={!selectedSize}
              onClick={addToBag}
            >
              ADD TO BAG
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;