import { useState } from "react";
import { useLocation, Link } from "wouter";
import { ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext.jsx";
import { useTheme } from "../context/ThemeContext.jsx";
import MiniCart from "./MiniCart.jsx";

export default function Header() {
  const [location] = useLocation();
  const { totalItems } = useCart();
  const { theme, toggleTheme } = useTheme();
  const [miniCartOpen, setMiniCartOpen] = useState(false);

  const isActive = (href) => location === href;

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 40,
        background: "hsl(var(--background))",
        borderBottom: "1px solid hsl(var(--border))",
      }}
    >
      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "0 24px",
          height: "56px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Link href="/" style={{ textDecoration: "none" }}>
          <span
            style={{
              fontSize: "18px",
              fontWeight: 700,
              color: "hsl(var(--foreground))",
              letterSpacing: "-0.02em",
            }}
          >
            Lumen
            <span style={{ color: "hsl(var(--accent))" }}>.</span>
          </span>
        </Link>

        <nav style={{ display: "flex", alignItems: "center", gap: "24px" }}>
          {[
            { href: "/", label: "Home" },
            { href: "/shop", label: "Shop" },
          ].map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              style={{
                fontSize: "14px",
                fontWeight: 500,
                textDecoration: "none",
                color: isActive(href)
                  ? "hsl(var(--accent))"
                  : "hsl(var(--foreground))",
              }}
            >
              {label}
            </Link>
          ))}
        </nav>

        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <button
            onClick={toggleTheme}
            style={{
              fontSize: "12px",
              fontWeight: 500,
              padding: "6px 12px",
              borderRadius: "6px",
              border: "1px solid hsl(var(--border))",
              background: "transparent",
              color: "hsl(var(--foreground))",
              cursor: "pointer",
            }}
          >
            {theme === "dark" ? "Light" : "Dark"}
          </button>

          <div style={{ position: "relative" }}>
            <button
              onClick={() => setMiniCartOpen((o) => !o)}
              style={{
                position: "relative",
                padding: "8px",
                borderRadius: "6px",
                border: "none",
                background: "transparent",
                color: "hsl(var(--foreground))",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
              }}
              aria-label="Cart"
            >
              <ShoppingBag size={20} />
              {totalItems > 0 && (
                <span
                  style={{
                    position: "absolute",
                    top: "-4px",
                    right: "-4px",
                    background: "hsl(var(--accent))",
                    color: "hsl(var(--accent-foreground))",
                    fontSize: "10px",
                    fontWeight: 700,
                    borderRadius: "9999px",
                    width: "16px",
                    height: "16px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {totalItems}
                </span>
              )}
            </button>
            {miniCartOpen && (
              <MiniCart onClose={() => setMiniCartOpen(false)} />
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
