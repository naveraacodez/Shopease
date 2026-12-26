# ShopEase

A responsive e-commerce web application built with React for Web Application Development, Assignment 3.

**Live demo:** _add your Vercel link here_

## Features
- Browse products fetched from a public API
- Search by name, filter by category, sort by price or rating
- Product detail page with stock and reviews
- Shopping cart: add, change quantity, remove, clear (saved in the browser)
- Checkout form with validation (demo only, no real payment)
- Loading and error states, 404 page, responsive layout

## Tech stack
React, Vite, React Router, Context API, CSS

## API
[DummyJSON Products API](https://dummyjson.com/docs/products)

## Run locally
Requires Node.js 22.12 or newer.

```bash
npm install
npm run dev
```
Then open http://localhost:5173. To create a production build, run `npm run build`.

## Project structure
```
src/
  components/  Navbar, Filters, ProductCard, Status
  context/     CartContext
  hooks/       useFetch
  pages/       Home, ProductDetails, Cart, Checkout, NotFound
```
