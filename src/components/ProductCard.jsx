import { memo, useState } from "react";
import { useCart } from "../context/CartContext.jsx";

function categoryLabel(cat) {
  return cat
    .split(" ")
    .map((w) => w[0].toUpperCase() + w.slice(1))
    .join(" ");
}

function ProductCard({ product }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <div
      style={{
        background: "hsl(var(--card))",
        border: "1px solid hsl(var(--border))",
        borderRadius: "0.5rem",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        transition: "box-shadow 0.2s",
      }}
    >
      <div
        style={{
          background: "#fff",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          height: "208px",
          padding: "16px",
        }}
      >
        <img
          src={product.image}
          alt={product.title}
          style={{
            maxHeight: "100%",
            maxWidth: "100%",
            objectFit: "contain",
            transition: "transform 0.3s",
          }}
        />
      </div>

      <div
        style={{
          padding: "16px",
          display: "flex",
          flexDirection: "column",
          flex: 1,
          gap: "4px",
        }}
      >
        <span
          style={{
            fontSize: "12px",
            fontWeight: 600,
            color: "hsl(var(--accent))",
          }}
        >
          {categoryLabel(product.category)}
        </span>
        <p
          style={{
            fontSize: "14px",
            fontWeight: 500,
            color: "hsl(var(--card-foreground))",
            flex: 1,
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {product.title}
        </p>
        <p
          style={{
            fontSize: "16px",
            fontWeight: 700,
            color: "hsl(var(--foreground))",
            marginTop: "4px",
          }}
        >
          ${product.price.toFixed(2)}
        </p>
        <button
          onClick={handleAdd}
          style={{
            marginTop: "12px",
            width: "100%",
            padding: "10px",
            fontSize: "14px",
            fontWeight: 600,
            borderRadius: "6px",
            border: "none",
            cursor: "pointer",
            background: "hsl(var(--primary))",
            color: "hsl(var(--primary-foreground))",
            transition: "opacity 0.2s",
          }}
        >
          {added ? "Added!" : "Add to cart"}
        </button>
      </div>
    </div>
  );
}

export default memo(ProductCard);
