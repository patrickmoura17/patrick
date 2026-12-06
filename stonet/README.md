# Stonet: Worldwide Stone Marketplace

A clickable front-end prototype of a B2B marketplace for natural and engineered
stone: marble, granite, quartzite, quartz, travertine, limestone, onyx, slate
and sintered stone.

## What works

- **Homepage**: hero search, stone categories, trending products, top suppliers.
- **Search**: keyword and stone-type search with filters (country of origin,
  finish, verified suppliers, minimum order, price) and sorting.
- **Product page**: volume price tiers, finish / thickness / quantity options,
  estimated total, contact-supplier and sample-request forms, save to favourites.
- **Suppliers**: directory with country filter and supplier profile pages.
- **Buying requests (RFQ)**: post one request; the page shows which suppliers match.
- **My Stonet**: your buying requests, inquiries and saved products.

All suppliers, prices and ratings are invented sample data
(`src/data.js`). Requests and favourites are stored in the browser's
`localStorage`; nothing is sent anywhere. Stone images are drawn in code with
SVG noise filters (`src/components/StoneSwatch.jsx`), so there are no photos.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # static site in dist/ (works from any folder or host)
```

## Stack

React 18, React Router 6 (hash routing, so the built site needs no server
rewrites), Vite 5, plain CSS.
