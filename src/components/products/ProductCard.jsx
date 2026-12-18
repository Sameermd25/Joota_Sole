
import { Heart, ArrowUpRight } from "lucide-react";

function ProductCard({ product }) {
  const discount = Math.round(
    ((product.mrp - product.price) / product.mrp) * 100
  );

  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <span className="product-tag">{product.tag}</span>
        <button className="wishlist-button" aria-label="Add to wishlist">
          <Heart size={19} />
        </button>

        <img
          src={product.image}
          alt={`${product.brand} ${product.name}`}
          loading="lazy"
        />

        <button className="quick-add">
          QUICK ADD <ArrowUpRight size={16} />
        </button>
      </div>

      <div className="product-info">
        <span className="product-brand">{product.brand}</span>
        <h3>{product.name}</h3>
        <span className="product-color">{product.color}</span>

        <div className="product-pricing">
          <strong>₹{product.price.toLocaleString("en-IN")}</strong>
          <del>₹{product.mrp.toLocaleString("en-IN")}</del>
          <span>{discount}% OFF</span>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
