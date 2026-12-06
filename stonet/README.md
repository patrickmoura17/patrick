# Stonet: Worldwide Stone Marketplace

A clickable front-end prototype of a B2B marketplace for natural and engineered
stone: marble, granite, quartzite, quartz, travertine, limestone, onyx, slate
and sintered stone.

## What works

- **Bundles only.** Every listing is one bundle of slabs from one block. It shows the FOB price per sq ft, the bundle total and an estimated price delivered to the buyer's state ("Deliver to" in the top bar).
- **Option 1: build your own container** (`/container`).
  - Up to 6 bundles that load at the same origin port.
  - Weight limit enforced.
  - The buyer picks one of 10 US ports, ranked from cheapest for their state.
- **Option 2: shared containers** (`/shared`).
  - Scheduled sailings with fill bars.
  - A 10% deposit holds a space; the balance is due when the container is full.
- **US warehouse stock** (`/search?stock=us`).
  - Bundles consigned (CFR) to NY/NJ, Houston, Kansas City and San Francisco.
  - Delivered by truck with a forklift.
- **Delivered-cost engine** (`src/logistics.js`). It adds up:
  - supplier price, ocean freight and insurance;
  - estimated duties, MPF/HMF, broker/ISF/port;
  - inspections and consolidation;
  - truck + forklift and the Stonet fee.

  Every rate is a placeholder, editable at `/settings`.
- **Separate buyer and seller sign-in** (`/login`).
  - Checkout requires a buyer account.
  - Payment options: ACH, wire, card, and Visa B2B Connect (planned).
  - Payment is held in escrow.
- **Order tracking** in My Stonet. The timeline runs: escrow → inspection → loading → sailing → customs → truck → delivery → payout.
- **Video calls**: book a call to see the real slabs, with the supplier or a Stonet inspector.
- **Seller portal** (`/seller`):
  - dashboard;
  - list a bundle, FOB or consigned, with a commission and payout preview;
  - orders and payouts;
  - US warehouse consignment requests;
  - video-call requests;
  - plans (Free 5%, Partner, Premium).
- **How it works / fees** (`/pricing`), supplier directory, and buying requests (RFQ).

All suppliers, prices and ratings are invented sample data
(`src/data.js`). Accounts, orders and requests live in the browser's
`localStorage`; nothing is sent anywhere and no payment is taken. Stone images
are drawn in code with SVG noise filters (`src/components/StoneSwatch.jsx`).

See `docs/business-plan-review.md` for how the plan maps to the prototype,
corrections to the plan's numbers, and what a real launch needs.

## As an app

Stonet is an installable web app (PWA):

- **Install on iPhone:** open it in Safari, tap Share, then Add to Home Screen.
- **Install on Android or desktop Chrome:** use the "Install" button in the banner, or the browser menu.

Once installed it opens full screen with a bottom tab bar and works offline after the first visit (`public/sw.js`). The app details and icons live in `public/manifest.webmanifest` and `public/icons/`.

For the App Store and Google Play, the same build can be wrapped with Capacitor. That needs a Mac with Xcode for iOS, Android Studio for Android, and developer accounts on both stores.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # static site in dist/ (works from any folder or host)
```

## Stack

React 18, React Router 6 (hash routing, so the built site needs no server
rewrites), Vite 5, plain CSS.
