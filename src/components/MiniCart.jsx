import { useRef, useEffect } from "react";
import { useCart } from "../context/CartContext.jsx";
import { useLocation } from "wouter";

export default function MiniCart({ onClose }) {
  const { items, subtotal } = useCart();
  const [, navigate] = useLocation();
  const ref = useRef(null);

  useEffect(() => {
    function handler(e) {
      if (ref.current && !ref.current.contains(e.target)) {
        onClose();
      }
    }
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [onClose]);

  const s = {
    wrap: {
      position: "absolute",
      right: 0,
      top: "100%",
      marginTop: "8px",
      width: "320px",
      background: "hsl(var(--card))",
      border: "1px solid hsl(var(--border))",
      borderRadius: "12px",
      boxShadow: "0 10px 40px rgba(0,0,0,0.15)",
      zIndex: 50,
      overflow: "hidden",
    },
    header: {
      padding: "16px",
      borderBottom: "1px solid hsl(var(--border))",
    },
    label: {
      fontSize: "11px",
      fontWeight: 600,
      textTransform: "uppercase",
      letterSpacing: "0.08em",
      color: "hsl(var(--muted-foreground))",
    },
    list: {
      maxHeight: "288px",
      overflowY: "auto",
    },
    item: {
      display: "flex",
      alignItems: "center",
      gap: "12px",
      padding: "12px",
      borderBottom: "1px solid hsl(var(--border))",
    },
    imgBox: {
      width: "48px",
      height: "48px",
      background: "#fff",
      borderRadius: "6px",
      border: "1px solid hsl(var(--border))",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0,
    },
    footer: {
      padding: "16px",
      borderTop: "1px solid hsl(var(--border))",
    },
    subtotalRow: {
      display: "flex",
      justifyContent: "space-between",
      fontSize: "14px",
      fontWeight: 600,
      marginBottom: "12px",
    },
    viewBtn: {
      width: "100%",
      padding: "8px",
      fontSize: "14px",
      fontWeight: 600,
      borderRadius: "6px",
      border: "1px solid hsl(var(--border))",
      background: "transparent",
      color: "hsl(var(--foreground))",
      cursor: "pointer",
      marginBottom: "8px",
    },
    checkoutBtn: (disabled) => ({
      width: "100%",
      padding: "10px",
      fontSize: "14px",
      fontWeight: 600,
      borderRadius: "6px",
      border: "none",
      background: disabled ? "hsl(var(--muted))" : "hsl(var(--accent))",
      color: disabled
        ? "hsl(var(--muted-foreground))"
        : "hsl(var(--accent-foreground))",
      cursor: disabled ? "not-allowed" : "pointer",
      opacity: disabled ? 0.5 : 1,
    }),
  };

  return (
    <div ref={ref} style={s.wrap}>
      <div style={s.header}>
        <p style={s.label}>Mini cart</p>
      </div>

      {items.length === 0 ? (
        <div
          style={{
            padding: "24px",
            textAlign: "center",
            fontSize: "14px",
            color: "hsl(var(--muted-foreground))",
          }}
        >
          Your cart is empty
        </div>
      ) : (
        <div style={s.list}>
          {items.map(({ product, quantity }) => (
            <div key={product.id} style={s.item}>
              <div style={s.imgBox}>
                <img
                  src={product.image}
                  alt={product.title}
                  style={{ width: "40px", height: "40px", objectFit: "contain" }}
                />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <p
                  style={{
                    fontSize: "12px",
                    fontWeight: 500,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  {product.title}
                </p>
                <p style={{ fontSize: "12px", color: "hsl(var(--muted-foreground))" }}>
                  {quantity} × ${product.price.toFixed(2)}
                </p>
              </div>
              <p style={{ fontSize: "12px", fontWeight: 600, flexShrink: 0 }}>
                ${(product.price * quantity).toFixed(2)}
              </p>
            </div>
          ))}
        </div>
      )}

      <div style={s.footer}>
        <div style={s.subtotalRow}>
          <span>Subtotal</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>
        <button
          style={s.viewBtn}
          onClick={() => { navigate("/cart"); onClose(); }}
        >
          View cart
        </button>
        <button
          style={s.checkoutBtn(items.length === 0)}
          disabled={items.length === 0}
        >
          Checkout
        </button>
      </div>
    </div>
  );
}
