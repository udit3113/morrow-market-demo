# Morrow Market — Grocery Storefront Demo

A premium, responsive grocery-commerce demonstration built with Next.js, React, TypeScript and CSS.

## Features

- Responsive editorial storefront and product catalogue
- Product search and category filters
- Product cards with add-to-cart controls
- Cart drawer with quantity controls, subtotal and delivery threshold
- Delivery postcode selector (demonstration only)
- Checkout preview with client-side validation (no real order/payment)
- Newsletter interaction (local demonstration only)
- Accessible labels, keyboard Escape handling and responsive navigation

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production checks

```bash
npm run typecheck
npm run build
npm start
```

## Important demo limitations

This is a portfolio demonstration, not a production grocery store. Products, prices, stock, delivery availability and offers are sample data. The cart persists in browser local storage. Checkout does not create a real order, charge a payment method, reserve inventory or send an email. The newsletter form does not subscribe to a mailing list. Before commercial use, connect a secure backend, real product/inventory data, delivery rules, order management, payment provider, transactional email and privacy/terms content.

Product imagery uses externally hosted Unsplash image URLs for demonstration. Replace with properly licensed client/product photography before a commercial deployment and ensure third-party image use complies with the relevant provider's terms.

## Brand

Morrow Market is a fictional grocery brand created as a TechDynamite portfolio concept.
