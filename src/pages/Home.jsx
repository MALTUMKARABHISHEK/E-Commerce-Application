import { useMemo } from "react";
import { Link } from "wouter";
import { useProducts } from "../hooks/useProducts.js";
import ProductCard from "../components/ProductCard.jsx";

export default function Home() {
  const { products, loading, error } = useProducts();

  const featured = useMemo(() => {
    if (!products.length) return [];
    const men = products.filter((p) => p.category === "men's clothing").slice(0, 2);
    const rest = products.filter((p) => p.category !== "men's clothing").slice(0, 2);
    return [...men, ...rest].slice(0, 4);
  }, [products]);

  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100%" }}>
      {/* Hero */}
      <section
        style={{
          background: "linear-gradient(135deg, #f97316 0%, #ef4444 60%, #dc2626 100%)",
          minHeight: "420px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            padding: "80px 24px",
            position: "relative",
            zIndex: 1,
          }}
        >
          <p
            style={{
              fontSize: "11px",
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: "0.15em",
              color: "rgba(255,255,255,0.7)",
              marginBottom: "16px",
            }}
          >
            Curated Essentials
          </p>
          <h1
            style={{
              fontSize: "clamp(2rem, 5vw, 3rem)",
              fontWeight: 700,
              color: "#fff",
              lineHeight: 1.2,
              maxWidth: "520px",
              marginBottom: "16px",
            }}
          >
            Design-forward goods for everyday life.
          </h1>
          <p
            style={{
              color: "rgba(255,255,255,0.75)",
              maxWidth: "420px",
              fontSize: "16px",
              lineHeight: 1.6,
              marginBottom: "32px",
            }}
          >
            Browse categories, filter in real time, and build your cart — all
            client-side after one fetch.
          </p>
          <Link href="/shop" style={{ textDecoration: "none" }}>
            <span
              style={{
                display: "inline-block",
                padding: "12px 24px",
                background: "#fff",
                color: "#ea580c",
                fontWeight: 600,
                fontSize: "14px",
                borderRadius: "9999px",
                boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
              }}
            >
              Shop collection
            </span>
          </Link>
        </div>
        {/* Decorative circles */}
        <div
          style={{
            position: "absolute",
            right: "-96px",
            top: "-96px",
            width: "384px",
            height: "384px",
            background: "rgba(255,255,255,0.05)",
            borderRadius: "9999px",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: "-48px",
            bottom: "-128px",
            width: "256px",
            height: "256px",
            background: "rgba(255,255,255,0.05)",
            borderRadius: "9999px",
          }}
        />
      </section>

      {/* Featured picks */}
      <section
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          width: "100%",
          padding: "48px 24px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            marginBottom: "24px",
          }}
        >
          <div>
            <h2 style={{ fontSize: "20px", fontWeight: 700, marginBottom: "4px" }}>
              Featured picks
            </h2>
            <p style={{ fontSize: "14px", color: "hsl(var(--muted-foreground))" }}>
              Highlight reel from the catalog
            </p>
          </div>
          <Link
            href="/shop"
            style={{
              fontSize: "14px",
              fontWeight: 500,
              color: "hsl(var(--accent))",
              textDecoration: "none",
            }}
          >
            View all →
          </Link>
        </div>

        {loading && (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
              gap: "16px",
            }}
          >
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                style={{
                  background: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                  height: "288px",
                  animation: "pulse 1.5s infinite",
                }}
              />
            ))}
          </div>
        )}

        {error && (
          <div
            style={{
              textAlign: "center",
              padding: "48px",
              color: "hsl(var(--destructive))",
              fontSize: "14px",
            }}
          >
            Failed to load products: {error}
          </div>
        )}

        {!loading && !error && (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
              gap: "16px",
            }}
          >
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
