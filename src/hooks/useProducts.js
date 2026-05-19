import { useEffect, useState } from "react";

let cachedProducts = null;

export function useProducts() {
  const [products, setProducts] = useState(cachedProducts ?? []);
  const [loading, setLoading] = useState(cachedProducts === null);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (cachedProducts !== null) {
      setProducts(cachedProducts);
      setLoading(false);
      return;
    }

    let cancelled = false;
    setLoading(true);

    fetch("https://fakestoreapi.com/products")
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      })
      .then((data) => {
        if (!cancelled) {
          cachedProducts = data;
          setProducts(data);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err.message || "Failed to load products");
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return { products, loading, error };
}

export function useCategories(products) {
  return Array.from(new Set(products.map((p) => p.category))).sort();
}
