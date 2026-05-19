import { useMemo, useState, useCallback } from "react";
import { useProducts, useCategories } from "../hooks/useProducts.js";
import ProductCard from "../components/ProductCard.jsx";

function categoryLabel(cat) {
  return cat
    .split(" ")
    .map((w) => w[0].toUpperCase() + w.slice(1))
    .join(" ");
}

function applyFilters(products, search, categories, sort) {
  let result = products;

  if (search.trim()) {
    const q = search.toLowerCase();
    result = result.filter((p) => p.title.toLowerCase().includes(q));
  }

  if (categories.length > 0) {
    result = result.filter((p) => categories.includes(p.category));
  }

  result = [...result].sort((a, b) => {
    if (sort === "price-asc") return a.price - b.price;
    if (sort === "price-desc") return b.price - a.price;
    if (sort === "title-asc") return a.title.localeCompare(b.title);
    if (sort === "title-desc") return b.title.localeCompare(a.title);
    return 0;
  });

  return result;
}

export default function Shop() {
  const { products, loading, error } = useProducts();
  const allCategories = useCategories(products);

  const [search, setSearch] = useState("");
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [sort, setSort] = useState("price-asc");

  const toggleCategory = useCallback((cat) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  }, []);

  const filtered = useMemo(
    () => applyFilters(products, search, selectedCategories, sort),
    [products, search, selectedCategories, sort]
  );

  const sidebarStyle = {
    width: "256px",
    flexShrink: 0,
  };

  const inputStyle = {
    width: "100%",
    fontSize: "14px",
    padding: "8px 12px",
    borderRadius: "6px",
    border: "1px solid hsl(var(--border))",
    background: "hsl(var(--background))",
    color: "hsl(var(--foreground))",
    outline: "none",
  };

  const labelStyle = {
    fontSize: "11px",
    fontWeight: 600,
    textTransform: "uppercase",
    letterSpacing: "0.08em",
    color: "hsl(var(--muted-foreground))",
    marginBottom: "8px",
    display: "block",
  };

  return (
    <div
      style={{
        maxWidth: "1280px",
        margin: "0 auto",
        padding: "32px 24px",
        display: "flex",
        gap: "32px",
        alignItems: "flex-start",
      }}
    >
      {/* Sidebar */}
      <aside style={sidebarStyle}>
        <h1 style={{ fontSize: "24px", fontWeight: 700, marginBottom: "4px" }}>
          Shop
        </h1>
        <p
          style={{
            fontSize: "12px",
            color: "hsl(var(--muted-foreground))",
            marginBottom: "24px",
          }}
        >
          Search, multi-category filter, and sort run entirely in the browser.
        </p>

        {/* Search */}
        <div style={{ marginBottom: "24px" }}>
          <span style={labelStyle}>Search</span>
          <div style={{ position: "relative" }}>
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by title..."
              style={inputStyle}
            />
          </div>
        </div>

        {/* Category */}
        <div style={{ marginBottom: "24px" }}>
          <span style={labelStyle}>Category</span>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {allCategories.map((cat) => (
              <label
                key={cat}
                style={{ display: "flex", alignItems: "center", gap: "8px", cursor: "pointer" }}
              >
                <input
                  type="checkbox"
                  checked={selectedCategories.includes(cat)}
                  onChange={() => toggleCategory(cat)}
                  style={{ accentColor: "hsl(var(--accent))" }}
                />
                <span style={{ fontSize: "14px" }}>{categoryLabel(cat)}</span>
              </label>
            ))}
          </div>
          {selectedCategories.length > 0 && (
            <button
              onClick={() => setSelectedCategories([])}
              style={{
                marginTop: "8px",
                fontSize: "12px",
                color: "hsl(var(--accent))",
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: 0,
                textDecoration: "underline",
              }}
            >
              Clear categories
            </button>
          )}
        </div>

        {/* Sort */}
        <div>
          <span style={labelStyle}>Sort</span>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            style={inputStyle}
          >
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="title-asc">Title: A–Z</option>
            <option value="title-desc">Title: Z–A</option>
          </select>
        </div>
      </aside>

      {/* Product grid */}
      <main style={{ flex: 1 }}>
        {loading && (
          <>
            <p style={{ fontSize: "14px", color: "hsl(var(--muted-foreground))", marginBottom: "16px" }}>
              Loading products…
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px" }}>
              {[...Array(9)].map((_, i) => (
                <div
                  key={i}
                  style={{
                    background: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                    height: "288px",
                  }}
                />
              ))}
            </div>
          </>
        )}

        {error && (
          <div style={{ color: "hsl(var(--destructive))", fontSize: "14px", padding: "32px", textAlign: "center" }}>
            Failed to load products: {error}
          </div>
        )}

        {!loading && !error && (
          <>
            <p style={{ fontSize: "14px", color: "hsl(var(--muted-foreground))", marginBottom: "16px" }}>
              Showing{" "}
              <strong style={{ color: "hsl(var(--foreground))" }}>{filtered.length}</strong>{" "}
              {filtered.length === 1 ? "product" : "products"}
            </p>

            {filtered.length === 0 ? (
              <div style={{ textAlign: "center", padding: "64px 0", color: "hsl(var(--muted-foreground))", fontSize: "14px" }}>
                No products match your filters.
                <br />
                <button
                  onClick={() => { setSearch(""); setSelectedCategories([]); }}
                  style={{
                    marginTop: "12px",
                    color: "hsl(var(--accent))",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    textDecoration: "underline",
                    fontSize: "14px",
                  }}
                >
                  Clear all filters
                </button>
              </div>
            ) : (
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
                  gap: "16px",
                }}
              >
                {filtered.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
