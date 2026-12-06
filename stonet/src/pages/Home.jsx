import { Link } from "react-router-dom";
import { categories, products, suppliers, varieties } from "../data.js";
import { SearchBar, Stars, VerifiedBadge } from "../components/Layout.jsx";
import ProductCard from "../components/ProductCard.jsx";
import StoneSwatch from "../components/StoneSwatch.jsx";

const heroVariety = "calacatta-gold";
const catSwatch = { marble: "statuario", granite: "blue-bahia", quartzite: "taj-mahal", quartz: "quartz-snow", travertine: "travertine-classico", limestone: "jerusalem-gold", onyx: "honey-onyx", slate: "rustic-slate", sintered: "sintered-pietra" };

export default function Home() {
  const trending = [...products].sort((a, b) => b.sold - a.sold).slice(0, 8);
  const topSuppliers = suppliers.filter((s) => s.verified).sort((a, b) => b.rating - a.rating).slice(0, 4);
  const counts = Object.fromEntries(categories.map((c) => [c.id, products.filter((p) => p.cat === c.id).length]));

  return (
    <>
      <section className="hero">
        <StoneSwatch varietyId={heroVariety} seed={42} className="hero-bg" rounded={false} />
        <div className="wrap hero-inner">
          <h1>Source stone direct from the quarry</h1>
          <p>Compare slabs, tiles and countertops from {suppliers.length} quarries and factories in {new Set(suppliers.map((s) => s.country)).size} countries. Get quotes in hours, not weeks.</p>
          <SearchBar big />
          <div className="hero-tags">
            Popular:
            {["Calacatta slabs", "Absolute Black countertops", "Travertine pavers", "Onyx backlit"].map((t) => (
              <Link key={t} to={`/search?q=${encodeURIComponent(t.split(" ").slice(0, 2).join(" "))}`}>{t}</Link>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap trust">
        <div><b>{products.length}</b> products listed</div>
        <div><b>{suppliers.filter((s) => s.verified).length}</b> verified suppliers</div>
        <div><b>{varieties.length}</b> stone varieties</div>
        <div><b>Samples</b> before you commit</div>
      </section>

      <section className="wrap section">
        <div className="section-head">
          <h2>Shop by stone type</h2>
          <Link to="/search">See all products →</Link>
        </div>
        <div className="cat-grid">
          {categories.map((c) => (
            <Link key={c.id} to={`/search?cat=${c.id}`} className="cat-tile">
              <StoneSwatch varietyId={catSwatch[c.id]} seed={c.id.length * 13} rounded={false} />
              <div className="cat-tile-text">
                <b>{c.name}</b>
                <span>{counts[c.id]} products</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="wrap section rfq-banner">
        <div>
          <h2>Tell us what you need. Suppliers come to you.</h2>
          <p>Post one buying request with your stone, size, quantity and port. Matching suppliers send you quotes to compare side by side.</p>
        </div>
        <Link to="/rfq" className="btn btn-accent btn-lg">Post a buying request</Link>
      </section>

      <section className="wrap section">
        <div className="section-head">
          <h2>Trending products</h2>
          <Link to="/search?sort=best">More →</Link>
        </div>
        <div className="product-grid">
          {trending.map((p) => <ProductCard key={p.id} p={p} />)}
        </div>
      </section>

      <section className="wrap section">
        <div className="section-head">
          <h2>Top-rated suppliers</h2>
          <Link to="/suppliers">Supplier directory →</Link>
        </div>
        <div className="supplier-grid">
          {topSuppliers.map((s) => (
            <Link key={s.id} to={`/supplier/${s.id}`} className="card supplier-card">
              <div className="supplier-swatches">
                {s.varieties.slice(0, 3).map((v, i) => <StoneSwatch key={v} varietyId={v} seed={i + 3} rounded={false} />)}
              </div>
              <div className="supplier-card-body">
                <b>{s.name}</b>
                <span className="muted small">{s.flag} {s.city}, {s.country}</span>
                <span className="row gap-sm">{s.verified && <VerifiedBadge />}<Stars value={s.rating} /></span>
                <span className="muted small">{s.type} · since {s.since}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="wrap section how">
        <h2>How Stonet works</h2>
        <ol>
          <li><b>Search or post a request.</b> Filter by stone, finish, thickness, origin and minimum order, or let suppliers come to you.</li>
          <li><b>Compare and sample.</b> Ask for prices, packing and lead times, and order samples before committing to a container.</li>
          <li><b>Order and ship.</b> Agree terms (FOB, CIF, DAP) and track production through to delivery at your port.</li>
        </ol>
      </section>
    </>
  );
}
