import { Link } from "wouter";
import { Minus, Plus } from "lucide-react";
import { useCart } from "../context/CartContext.jsx";

const SHIPPING = 5.99;

export default function Cart() {
  const { items, removeFromCart, updateQuantity, subtotal } = useCart();

  if (items.length === 0) {
    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          flex: 1,
          padding: "96px 24px",
          textAlign: "center",
        }}
      >
        <p style={{ fontSize: "20px", fontWeight: 600, marginBottom: "8px" }}>
          Your cart is empty
        </p>
        <Link
          href="/shop"
          style={{ fontSize: "14px", color: "hsl(var(--accent))", textDecoration: "none" }}
        >
          Continue shopping
        </Link>
      </div>
    );
  }

  const total = subtotal + SHIPPING;

  return (
    <div
      style={{
        maxWidth: "896px",
        margin: "0 auto",
        padding: "40px 24px",
      }}
    >
      <h1 style={{ fontSize: "24px", fontWeight: 700, marginBottom: "32px" }}>
        Your cart
      </h1>

      <div style={{ display: "flex", gap: "32px", alignItems: "flex-start", flexWrap: "wrap" }}>
        {/* Items list */}
        <div style={{ flex: 1, minWidth: "300px", display: "flex", flexDirection: "column", gap: "16px" }}>
          {items.map(({ product, quantity }) => {
            const lineTotal = product.price * quantity;
            return (
              <div
                key={product.id}
                style={{
                  background: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "12px",
                  padding: "16px",
                  display: "flex",
                  alignItems: "center",
                  gap: "16px",
                }}
              >
                <div
                  style={{
                    width: "64px",
                    height: "64px",
                    background: "#fff",
                    borderRadius: "8px",
                    border: "1px solid hsl(var(--border))",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <img
                    src={product.image}
                    alt={product.title}
                    style={{ width: "56px", height: "56px", objectFit: "contain" }}
                  />
                </div>

                <div style={{ flex: 1, minWidth: 0 }}>
                  <p
                    style={{
                      fontSize: "14px",
                      fontWeight: 500,
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                      marginBottom: "2px",
                    }}
                  >
                    {product.title}
                  </p>
                  <p style={{ fontSize: "12px", color: "hsl(var(--muted-foreground))" }}>
                    ${product.price.toFixed(2)} each
                  </p>

                  <div style={{ display: "flex", alignItems: "center", gap: "12px", marginTop: "12px" }}>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "6px",
                        overflow: "hidden",
                      }}
                    >
                      <button
                        onClick={() => updateQuantity(product.id, quantity - 1)}
                        style={{
                          padding: "6px 10px",
                          border: "none",
                          background: "transparent",
                          cursor: "pointer",
                          color: "hsl(var(--foreground))",
                          display: "flex",
                          alignItems: "center",
                        }}
                      >
                        <Minus size={12} />
                      </button>
                      <span
                        style={{
                          fontSize: "14px",
                          fontWeight: 500,
                          padding: "0 8px",
                          minWidth: "32px",
                          textAlign: "center",
                        }}
                      >
                        {quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(product.id, quantity + 1)}
                        style={{
                          padding: "6px 10px",
                          border: "none",
                          background: "transparent",
                          cursor: "pointer",
                          color: "hsl(var(--foreground))",
                          display: "flex",
                          alignItems: "center",
                        }}
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                    <button
                      onClick={() => removeFromCart(product.id)}
                      style={{
                        fontSize: "12px",
                        color: "hsl(var(--destructive))",
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        textDecoration: "underline",
                      }}
                    >
                      Remove
                    </button>
                  </div>
                </div>

                <p style={{ fontSize: "14px", fontWeight: 700, flexShrink: 0 }}>
                  ${lineTotal.toFixed(2)}
                </p>
              </div>
            );
          })}
        </div>

        {/* Order summary */}
        <aside
          style={{
            width: "288px",
            flexShrink: 0,
            background: "hsl(var(--card))",
            border: "1px solid hsl(var(--border))",
            borderRadius: "12px",
            padding: "24px",
            position: "sticky",
            top: "80px",
          }}
        >
          <h2 style={{ fontSize: "16px", fontWeight: 700, marginBottom: "16px" }}>
            Order summary
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px", fontSize: "14px" }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span style={{ color: "hsl(var(--muted-foreground))" }}>Subtotal</span>
              <span style={{ fontWeight: 500 }}>${subtotal.toFixed(2)}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span style={{ color: "hsl(var(--muted-foreground))" }}>Shipping</span>
              <span style={{ fontWeight: 500 }}>${SHIPPING.toFixed(2)}</span>
            </div>
            <div
              style={{
                borderTop: "1px solid hsl(var(--border))",
                paddingTop: "12px",
                display: "flex",
                justifyContent: "space-between",
                fontWeight: 700,
              }}
            >
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>

          <button
            style={{
              marginTop: "24px",
              width: "100%",
              padding: "12px",
              fontSize: "14px",
              fontWeight: 600,
              borderRadius: "6px",
              border: "none",
              background: "hsl(var(--accent))",
              color: "hsl(var(--accent-foreground))",
              cursor: "pointer",
            }}
          >
            Proceed to checkout
          </button>
        </aside>
      </div>
    </div>
  );
}
