
import { X, Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import "./CartDrawer.css";

const sizes = [6, 7, 8, 9, 10, 11];

function money(amount) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

function CartDrawer({
  bag,
  subtotal,
  mrpTotal,
  savings,
  delivery,
  total,
  onClose,
  onQuantityChange,
  onRemove,
  onSizeChange,
}) {
  const bagCount = bag.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const remaining = Math.max(0, 1000 - subtotal);

  return (
    <div className="cart-backdrop" onClick={onClose}>
      <aside
        className="cart-drawer"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="cart-header">
          <div>
            <span className="eyebrow">YOUR SELECTION</span>
            <h2>YOUR BAG ({bagCount})</h2>
          </div>

          <button
            className="cart-close"
            onClick={onClose}
            aria-label="Close bag"
          >
            <X />
          </button>
        </div>

        {bag.length === 0 ? (
          <div className="cart-empty">
            <ShoppingBag size={42} />
            <h3>Your bag is looking empty.</h3>
            <p>Good things are waiting to be discovered.</p>

            <button onClick={onClose}>
              CONTINUE SHOPPING
            </button>
          </div>
        ) : (
          <>
            <div className="delivery-progress">
              {delivery === 0
                ? "You've unlocked complimentary delivery!"
                : `Add ${money(remaining)} more for complimentary delivery.`}
            </div>

            <div className="cart-items">
              {bag.map((item) => {
                const product = item.product;

                return (
                  <article
                    className="cart-item"
                    key={`${product.id}-${item.size}`}
                  >
                    <img
                      src={product.image}
                      alt={`${product.brand} ${product.name}`}
                    />

                    <div className="cart-item-details">
                      <span className="product-brand">
                        {product.brand}
                      </span>

                      <h3>{product.name}</h3>
                      <p>{product.color}</p>

                      <label className="cart-size-label">
                        SIZE (UK)

                        <select
                          value={item.size}
                          onChange={(e) =>
                            onSizeChange(
                              product.id,
                              item.size,
                              Number(e.target.value)
                            )
                          }
                        >
                          {sizes.map((size) => (
                            <option key={size} value={size}>
                              {size}
                            </option>
                          ))}
                        </select>
                      </label>

                      <div className="cart-item-bottom">
                        <div className="quantity-control">
                          <button
                            onClick={() =>
                              onQuantityChange(
                                product.id,
                                item.size,
                                -1
                              )
                            }
                            aria-label="Decrease quantity"
                          >
                            <Minus size={13} />
                          </button>

                          <span>{item.quantity}</span>

                          <button
                            onClick={() =>
                              onQuantityChange(
                                product.id,
                                item.size,
                                1
                              )
                            }
                            aria-label="Increase quantity"
                          >
                            <Plus size={13} />
                          </button>
                        </div>

                        <strong>
                          {money(product.price * item.quantity)}
                        </strong>
                      </div>

                      <button
                        className="remove-item"
                        onClick={() =>
                          onRemove(product.id, item.size)
                        }
                      >
                        <Trash2 size={13} />
                        REMOVE
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="cart-summary">
              <h3>ORDER SUMMARY</h3>

              <div className="summary-row">
                <span>MRP</span>
                <span>{money(mrpTotal)}</span>
              </div>

              <div className="summary-row savings-row">
                <span>Product discount</span>
                <span>-{money(savings)}</span>
              </div>

              <div className="summary-row">
                <span>Delivery</span>
                <span>
                  {delivery === 0 ? "FREE" : money(delivery)}
                </span>
              </div>

              <div className="summary-total">
                <strong>PAYABLE TOTAL</strong>
                <strong>{money(total)}</strong>
              </div>

              <p className="cart-note">
                Taxes, if applicable, are included in displayed prices.
              </p>

              <button className="checkout-button" disabled>
                CHECKOUT — {money(total)}
              </button>

              <p className="checkout-coming-soon">
                Checkout will be available in the next milestone.
              </p>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}

export default CartDrawer;
