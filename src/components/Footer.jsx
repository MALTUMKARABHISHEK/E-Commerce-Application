export default function Footer() {
  return (
    <footer
      style={{ borderTop: "1px solid hsl(var(--border))" }}
      className="mt-auto py-5 px-6 flex items-center justify-between text-xs"
      sx={{ color: "hsl(var(--muted-foreground))" }}
    >
      <span style={{ color: "hsl(var(--muted-foreground))" }}>
        Assignment 2 — E-commerce demo · Fake Store API
      </span>
      <span style={{ color: "hsl(var(--muted-foreground))" }}>
        For portfolio screenshots only. Not a real store.
      </span>
    </footer>
  );
}
