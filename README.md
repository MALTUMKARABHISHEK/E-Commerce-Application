# Lumen E-Commerce

A responsive e-commerce frontend built with React (JavaScript) + Vite + Tailwind CSS.

## Setup

```bash
npm install
npm run dev
```

Then open http://localhost:5173

## Stack

- React 18 (plain JavaScript / JSX — no TypeScript)
- Vite 6
- Tailwind CSS v4
- Wouter (lightweight React router)
- Lucide React (icons)
- Fake Store API (https://fakestoreapi.com)

## Features

- Homepage with hero section and featured products
- Shop page with real-time search, multi-category filter, and sort
- Mini cart dropdown with subtotal
- Full cart page with quantity adjuster and order summary
- Dark mode toggle (persisted to localStorage)
- Cart persisted to localStorage across page refreshes

## File Structure

```
src/
├── App.jsx
├── main.jsx
├── index.css
├── context/
│   ├── CartContext.jsx      ← cart state + localStorage
│   └── ThemeContext.jsx     ← dark/light toggle
├── hooks/
│   └── useProducts.js       ← fetch + cache from Fake Store API
├── pages/
│   ├── Home.jsx
│   ├── Shop.jsx
│   ├── Cart.jsx
│   └── NotFound.jsx
└── components/
    ├── Header.jsx
    ├── MiniCart.jsx
    ├── ProductCard.jsx
    └── Footer.jsx
```
