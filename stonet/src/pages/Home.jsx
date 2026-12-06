import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { categories, products, suppliers } from "../data.js";
import { loadCosts, originById, portById, sharedContainers, warehouses } from "../logistics.js";
import { useStore } from "../store.jsx";
import { Flag, LoadMore, SearchBar, SectionTitle, Stars, VerifiedBadge } from "../components/Layout.jsx";
import ProductCard from "../components/ProductCard.jsx";
import StoneSwatch from "../components/StoneSwatch.jsx";

const slides = [
  { variety: "calacatta-gold", seed: 42, kicker: "Carrara → New York", title: "Stone straight from the quarry to your door", text: "Buy by the bundle at the supplier's price. We handle freight, US customs and truck delivery with a forklift, state to state.", cta: "Browse bundles", to: "/search" },
  { variety: "blue-bahia", seed: 7, kicker: "Brazil → Houston", title: "Fill your own container", text: "Pick up to 6 bundles that load at the same port, choose the US port, and see the delivered price before you pay.", cta: "Bundles from Brazil", to: "/search?origin=VIX" },
  { variety: "travertine-classico", seed: 11, kicker: "Xiamen → Los Angeles", title: "Or share a container", text: "Only need one or two bundles? Secure your space on a scheduled container. It sails once it's full.", cta: "See shared containers", to: "/shared" },
];

function Hero() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return undefined;
    const t = setInterval(() => setI((x) => (x + 1) % slides.length), 6000);
    return () => clearInterval(t);
  }, [paused]);
  const s = slides[i];
  return (
    <section className="hero" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} aria-roledescription="carousel">
      <div className="hero-stage">
        {slides.map((sl, k) => (
          <div key={sl.variety} className={`hero-slide ${k === i ? "on" : ""}`} aria-hidden={k !== i}>
            <StoneSwatch varietyId={sl.variety} seed={sl.seed} rounded={false} />
          </div>
        ))}
        <div className="hero-copy" key={i}>
          <span className="hero-kicker">{s.kicker}</span>
          <h1>{s.title}</h1>
          <p>{s.text}</p>
          <Link to={s.to} className="btn-dark btn-lg">{s.cta}</Link>
        </div>
        <button className="hero-arrow prev" onClick={() => setI((i + slides.length - 1) % slides.length)} aria-label="Previous slide">‹</button>
        <button className="hero-arrow next" onClick={() => setI((i + 1) % slides.length)} aria-label="Next slide">›</button>
        <div className="hero-dots">
          {slides.map((sl, k) => (
            <button key={sl.variety} className={k === i ? "on" : ""} onClick={() => setI(k)} aria-label={`Slide ${k + 1}`} />
          ))}
        </div>
      </div>
      <aside className="hero-promo">
        <span className="promo-kicker">Ready in the US</span>
        <b>Warehouse stock in NY, Houston, Kansas City &amp; San Francisco</b>
        <p>Bundles already cleared and waiting. Truck + forklift delivery in days.</p>
        <Link to="/search?stock=us" className="btn-red">Shop US stock</Link>
      </aside>
    </section>
  );
}

function Shelf({ title, items, seeAll }) {
  const [n, setN] = useState(4);
  if (!items.length) return null;
  const more = n < items.length && n < 12;
  return (
    <section className="wrap shelf">
      <SectionTitle>{title}</SectionTitle>
      <div className="product-grid">
        {items.slice(0, n).map((p) => <ProductCard key={p.id} p={p} />)}
      </div>
      {more ? <LoadMore onClick={() => setN(n + 4)}>+ load more bundles</LoadMore> : <LoadMore to={seeAll}>view all {items.length} bundles</LoadMore>}
    </section>
  );
}

export default function Home() {
  const newArrivals = products.filter((p) => p.isNew);
  const inventory = [...products].sort((a, b) => b.sold * b.rating - a.sold * a.rating);
  const onSale = products.filter((p) => p.salePct > 0).sort((a, b) => b.salePct - a.salePct);
  const topSuppliers = suppliers.filter((s) => s.verified).sort((a, b) => b.rating - a.rating).slice(0, 4);
  const usStock = products.filter((p) => p.warehouseId);
  const store = useStore();
  const costs = loadCosts();
  const nextShared = sharedContainers().filter((s) => ["VIX-HOU", "XMN-LAX", "SPE-NYNJ"].includes(`${s.origin}-${s.port}`)).slice(0, 3);
  const catSwatch = { marble: "statuario", granite: "blue-bahia", quartzite: "taj-mahal", quartz: "quartz-snow", travertine: "travertine-classico", limestone: "jerusalem-gold", onyx: "honey-onyx", slate: "rustic-slate", sintered: "sintered-pietra" };

  return (
    <>
      <Hero />
      <div className="wrap search-strip">
        <SearchBar />
      </div>

      <section className="wrap shelf">
        <SectionTitle>Two ways to buy</SectionTitle>
        <div className="options-2">
          <div className="card option-card">
            <span className="option-num">Option 1</span>
            <h2>Build your own container</h2>
            <p>Choose up to {costs.containerBundles} bundles that load at the same port. Pick Houston, Los Angeles, New York/New Jersey or any of 10 US ports; we show the cheapest for your state.</p>
            <Link to="/search?stock=origin" className="btn-dark">Start a container</Link>
          </div>
          <div className="card option-card">
            <span className="option-num">Option 2</span>
            <h2>Join a shared container</h2>
            <p>Buy one bundle or a few. Pay a {costs.sharedDepositPct}% deposit to secure your space; the container sails once it's full.</p>
            <ul className="mini-sailings">
              {nextShared.map((s) => {
                const taken = s.filled + (store.sharedTaken[s.id] || 0);
                return (
                  <li key={s.id}>
                    <span>{originById[s.origin].name} → {portById[s.port].name}</span>
                    <span className="fill"><i style={{ width: `${(taken / costs.containerBundles) * 100}%` }} /></span>
                    <span>{costs.containerBundles - taken} free</span>
                  </li>
                );
              })}
            </ul>
            <Link to="/shared" className="btn-dark">See all sailings</Link>
          </div>
        </div>
        <ul className="promise">
          <li><b>Every price listed</b>Supplier price + delivered estimate to your state</li>
          <li><b>Inspected</b>Slabs and container loading checked by Stonet inspectors</li>
          <li><b>Escrow</b>Seller is paid after you confirm delivery</li>
          <li><b>Truck + forklift</b>Straight to your site, no warehouse needed</li>
        </ul>
      </section>

      <Shelf title="In US warehouses" items={usStock} seeAll="/search?stock=us" />
      <Shelf title="New arrivals" items={newArrivals} seeAll="/search?new=1" />
      <Shelf title="Full inventory" items={inventory} seeAll="/search" />
      <Shelf title="On sale" items={onSale} seeAll="/search?sale=1" />

      <section className="wrap shelf">
        <SectionTitle>Stone types</SectionTitle>
        <div className="cat-grid">
          {categories.map((c) => (
            <Link key={c.id} to={`/search?cat=${c.id}`} className="cat-tile">
              <StoneSwatch varietyId={catSwatch[c.id]} seed={c.id.length * 13} rounded={false} />
              <span>{c.name}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="wrap shelf">
        <SectionTitle>Top suppliers</SectionTitle>
        <div className="supplier-grid">
          {topSuppliers.map((s) => (
            <Link key={s.id} to={`/supplier/${s.id}`} className="scard">
              <div className="scard-swatches">
                {s.varieties.slice(0, 3).map((v, k) => <StoneSwatch key={v} varietyId={v} seed={k + 3} rounded={false} />)}
              </div>
              <div className="scard-body">
                <b>{s.name}</b>
                <Flag flag={s.flag} label={`${s.city}, ${s.country}`} />
                <span className="row gap-sm center">{s.verified && <VerifiedBadge />}<Stars value={s.rating} /></span>
                <span className="muted small">{s.type} · since {s.since}</span>
              </div>
            </Link>
          ))}
        </div>
        <LoadMore to="/suppliers">view supplier directory</LoadMore>
      </section>

      <section className="wrap shelf">
        <SectionTitle>US warehouses</SectionTitle>
        <div className="wh-grid">
          {warehouses.map((w) => (
            <Link key={w.id} to={`/search?stock=${w.id}`} className="card wh">
              <b>{w.name}</b>
              <span>{w.city}</span>
              <span className="muted small">{usStock.filter((p) => p.warehouseId === w.id).length} bundles in stock</span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
