# Stonet: how the plan maps to the prototype, and what to fix in the plan

## What the prototype does

| Plan item | Where it is |
|---|---|
| Option 1: build your own container (6 bundles) | `/container`, "Add to my container" on each bundle page |
| Option 2: join a shared container with a schedule, deposit until full | `/shared`, Option 2 on `/container` |
| Prices on every listing | Cards show the FOB $/sq ft, the bundle total and a delivered estimate for the buyer's state |
| Separate buyer and seller login | `/login` (Buyer / Seller tabs) |
| Bundle-only buying | Every listing is one bundle; there is no quantity field |
| Buyer picks the US port (10 ports) | Port list ranked from cheapest for the buyer's state |
| Lanes Brazil→Houston, Xiamen→LA, Carrara→NY | Shared-container schedule (`src/logistics.js`, `sharedLanes`) |
| Truck + forklift, state to state, no warehouse | "Truck + forklift delivery" line in every estimate |
| Price engine: supplier price + freight + taxes + costs to the buyer | `landedCost()` in `src/logistics.js` |
| FOB contract supplier→Stonet; CFR for consigned stock | Listing incoterm; consigned bundles carry a US warehouse price |
| Consignment to NY, Houston, Kansas City, San Francisco | Seller portal → US warehouses; `/search?stock=us` |
| Free plan (higher commission) or annual plan with warehouse space | `/pricing`, Seller portal → Plan |
| Slab and container inspectors, delivery guarantee, escrow | Every bundle page; order timeline in My Stonet |
| Video-call scheduling to see the material | "Schedule video call" on every bundle |
| Payment methods, Visa B2B Connect | Checkout (ACH, wire, card, Visa B2B Connect marked as planned) |

All rates are placeholders, editable at `/settings`.

## Things to fix in the plan before showing investors

1. **Revenue math.** "1% of a $2.5B market = $25M revenue" is wrong. 1% of $2.5B is **$25M of sales (GMV)**. At a 5% take rate that is about **$1.25M of revenue**. To reach $25M of revenue at 5%, you need $500M of GMV, or 20% of the market.
2. **Fees are inconsistent.** The plan says 5–10%, 10% and 5% in different places. Pick one model and use it everywhere. The prototype uses:
   - Buyers pay 2%.
   - Sellers pay 5% on the free plan, 3.5% on Partner ($3,600/yr) and 2.5% on Premium ($9,600/yr).
3. **"No stock, pure intermediary" vs "FOB contract between Stonet and the supplier".** If Stonet buys FOB and resells, Stonet holds title and is usually the importer of record. That brings:
   - working capital (you pay the supplier before the buyer pays you, unless escrow covers it),
   - a customs bond and importer liability for duties, classification and anti-dumping or countervailing duties,
   - cargo risk and insurance,
   - a sales-tax/resale structure.

   The alternative is to act as an agent: the buyer is the importer of record and Stonet only arranges the shipment. Decide which you are; it changes the legal setup, the cash needs and the margin.
4. **Tariffs change often.** US duties on stone from China and other origins have moved a lot recently, and anti-dumping cases exist for some stone products. Every delivered price must be re-quoted before payment (the prototype says so at checkout).
5. **Ukraine supply.** Black Sea shipping is disrupted. Routing through Constanța (Romania) by rail or truck adds cost and time. Treat Ukraine as an upside, not a base case.
6. **Shared containers need a rule for unfilled sailings.** For example, a deposit refund or a move to the next sailing, which is what the prototype states. They also need a cap on how long Stonet itself carries empty slots.
7. **Yo!Kart vs a custom build.** A ready-made marketplace script gets listings, logins and payments up quickly. The core of Stonet, though, is the landed-cost engine, container consolidation and the shipping schedule, which off-the-shelf software won't do. A practical path:
   - Launch on a template, or on this front-end with a simple backend.
   - Keep the cost engine and the container logic as your own code.

## Needed for a real launch

- A backend and database for accounts, listings, orders and documents.
- Verified business accounts (KYB) for both sides.
- A payments and escrow provider that supports B2B ACH and wire.
- Live freight rates from a forwarder or a rate API.
- A licensed customs broker.
- Trucking partners with forklift or Moffett delivery.
- Inspection partners at each origin.
- Insurance.
- Terms of sale covering the guarantee and the unfilled-container rules.
