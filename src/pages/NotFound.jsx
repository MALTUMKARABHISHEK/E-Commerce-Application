import { Link } from "wouter";

export default function NotFound() {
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
      <h1 style={{ fontSize: "48px", fontWeight: 700, marginBottom: "8px" }}>404</h1>
      <p style={{ color: "hsl(var(--muted-foreground))", marginBottom: "24px" }}>
        Page not found
      </p>
      <Link href="/" style={{ fontSize: "14px", color: "hsl(var(--accent))", textDecoration: "none" }}>
        Back to home
      </Link>
    </div>
  );
}
