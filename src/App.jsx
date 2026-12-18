
import Header from "./components/common/Header";
import Footer from "./components/common/Footer";
import ProductCard from "./components/products/ProductCard";
import products from "./data/products";
import { ArrowDown, ArrowRight } from "lucide-react";
import "./App.css";

function App() {
  return (
    <div className="app">
      <Header />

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
          <span>✳</span>
          <span>LIVE THE CULTURE</span>
          <span>✳</span>
          <span>STAY ORIGINAL</span>
          <span>✳</span>
          <span>MOVE DIFFERENT</span>
        </section>

        <section className="collection-section" id="shop">
          <div className="section-heading">
            <div>
              <span className="eyebrow">HANDPICKED FOR YOU</span>
              <h2>THE GOOD STUFF<span>.</span></h2>
              <p>Footwear worth stepping out for.</p>
            </div>

            <a href="#shop" className="view-all">
              VIEW COLLECTION <ArrowRight size={16} />
            </a>
          </div>

          <div className="category-pills">
            <button className="active">ALL SNEAKERS</button>
            <button>RUNNING</button>
            <button>LIFESTYLE</button>
            <button>CLASSICS</button>
          </div>

          <div className="product-grid">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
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
    </div>
  );
}

export default App;
