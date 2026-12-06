import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { categories, products, suppliers } from "../data.js";
import { Flag, LoadMore, SearchBar, SectionTitle, Stars, VerifiedBadge } from "../components/Layout.jsx";
import ProductCard from "../components/ProductCard.jsx";
import StoneSwatch from "../components/StoneSwatch.jsx";

const slides = [
  { variety: "calacatta-gold", seed: 42, kicker: "From the quarry to your project", title: "Buy stone direct from the source", text: `${suppliers.length} quarries, factories and distributors in ${new Set(suppliers.map((s) => s.country)).size} countries, one place to compare.`, cta: "Browse full inventory", to: "/search" },
  { variety: "blue-bahia", seed: 7, kicker: "Exotic granites & quartzites", title: "Fresh bundles from Brazil", text: "Polished and leathered slabs, block and bundle numbers on every listing.", cta: "See stock in Brazil", to: "/search?country=Brazil" },
  { variety: "travertine-classico", seed: 11, kicker: "One request, many quotes", title: "Tell suppliers what you need", text: "Post a buying request with your stone, size, quantity and port. Matching suppliers reply with prices.", cta: "Post a buying request", to: "/rfq" },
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
        <span className="promo-kicker">Now available</span>
        <b>Samples shipped worldwide</b>
        <p>Order a sample on any listing marked “samples available” before you commit to a container.</p>
        <Link to="/search" className="btn-red">Find samples</Link>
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
      {more ? <LoadMore onClick={() => setN(n + 4)} /> : <LoadMore to={seeAll}>view all {items.length} products</LoadMore>}
    </section>
  );
}

export default function Home() {
  const newArrivals = products.filter((p) => p.isNew);
  const inventory = [...products].sort((a, b) => b.sold * b.rating - a.sold * a.rating);
  const onSale = products.filter((p) => p.salePct > 0).sort((a, b) => b.salePct - a.salePct);
  const topSuppliers = suppliers.filter((s) => s.verified).sort((a, b) => b.rating - a.rating).slice(0, 4);
  const catSwatch = { marble: "statuario", granite: "blue-bahia", quartzite: "taj-mahal", quartz: "quartz-snow", travertine: "travertine-classico", limestone: "jerusalem-gold", onyx: "honey-onyx", slate: "rustic-slate", sintered: "sintered-pietra" };

  return (
    <>
      <Hero />
      <div className="wrap search-strip">
        <SearchBar />
      </div>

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
    </>
  );
}
