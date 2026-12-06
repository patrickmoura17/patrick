import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { categories, products, suppliers } from "../data.js";
import { loadCosts, originById, portById, sharedContainers, stateById, warehouses } from "../logistics.js";
import { useStore } from "../store.jsx";
import { Flag, LoadMore, SectionTitle, Stars, VerifiedBadge } from "../components/Layout.jsx";
import ProductCard from "../components/ProductCard.jsx";
import StoneSwatch from "../components/StoneSwatch.jsx";
import AppHome from "./AppHome.jsx";
import { useIsPhone } from "../hooks.js";

const slides = [
  { variety: "calacatta-gold", seed: 42, kicker: "Carrara → New York", title: "Stone straight from the quarry to your door", text: "Buy by the bundle at the supplier's price. We handle freight, US customs and truck delivery with a forklift.", cta: "Browse bundles", to: "/search" },
  { variety: "blue-bahia", seed: 7, kicker: "Brazil → Houston", title: "Fill your own container", text: "Pick up to 6 bundles that load at the same port, choose the US port, and see the delivered price before you pay.", cta: "Bundles from Brazil", to: "/search?origin=VIX&stock=origin" },
  { variety: "travertine-classico", seed: 11, kicker: "Xiamen → Los Angeles", title: "Or share a container", text: "Only need one or two bundles? Secure your space on a scheduled container. It sails once it's full.", cta: "See shared containers", to: "/shared" },
];

function Banner() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return undefined;
    const t = setInterval(() => setI((x) => (x + 1) % slides.length), 6000);
    return () => clearInterval(t);
  }, [paused]);
  const s = slides[i];
  return (
    <section className="banner" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} aria-roledescription="carousel">
      {slides.map((sl, k) => (
        <div key={sl.variety} className={`hero-slide ${k === i ? "on" : ""}`} aria-hidden={k !== i}>
          <StoneSwatch varietyId={sl.variety} seed={sl.seed} rounded={false} />
        </div>
      ))}
      <div className="banner-copy" key={i}>
        <span className="hero-kicker">{s.kicker}</span>
        <h1>{s.title}</h1>
        <p>{s.text}</p>
        <Link to={s.to} className="btn-red">{s.cta}</Link>
      </div>
      <div className="hero-dots">
        {slides.map((sl, k) => (
          <button key={sl.variety} className={k === i ? "on" : ""} onClick={() => setI(k)} aria-label={`Slide ${k + 1}`} />
        ))}
      </div>
    </section>
  );
}

function UserPanel() {
  const { user, orders, container, calls } = useStore();
  return (
    <aside className="user-panel">
      <div className="user-hello">
        <span className="avatar" aria-hidden="true">{(user?.name || "?").slice(0, 1).toUpperCase()}</span>
        <div>
          <small>Welcome to Stonet</small>
          <b>{user ? user.company || user.name : "Hi there"}</b>
        </div>
      </div>
      {user ? (
        <div className="user-stats">
          <Link to="/account?tab=orders"><b>{orders.length}</b>Orders</Link>
          <Link to="/container"><b>{container.items.length}</b>In container</Link>
          <Link to="/account?tab=calls"><b>{calls.length}</b>Video calls</Link>
        </div>
      ) : (
        <div className="user-btns">
          <Link to="/login?role=buyer" className="btn-red">Join as buyer</Link>
          <Link to="/login" className="btn">Sign in</Link>
        </div>
      )}
      <ul className="user-links">
        <li><Link to="/rfq">Post a buying request</Link></li>
        <li><Link to="/shared">Reserve container space</Link></li>
        <li><Link to="/seller">Sell on Stonet</Link></li>
      </ul>
    </aside>
  );
}

function QuickQuote() {
  const { prefs } = useStore();
  const [f, setF] = useState({ cat: "granite", details: "", qty: 6 });
  const nav = useNavigate();
  function submit(e) {
    e.preventDefault();
    nav(`/rfq?cat=${f.cat}&qty=${f.qty}&details=${encodeURIComponent(f.details)}`);
  }
  return (
    <section className="quote-band">
      <div className="wrap quote-inner">
        <div className="quote-copy">
          <h2>One request, multiple quotes</h2>
          <p>Tell us the stone and how many bundles. Matching suppliers reply with prices delivered to {stateById[prefs.stateId].name}.</p>
        </div>
        <form className="quote-form" onSubmit={submit}>
          <select value={f.cat} onChange={(e) => setF({ ...f, cat: e.target.value })} aria-label="Stone type">
            {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
          <input value={f.details} onChange={(e) => setF({ ...f, details: e.target.value })} placeholder="What are you looking for? e.g. Taj Mahal leathered 3cm" aria-label="Details" />
          <input type="number" min={1} value={f.qty} onChange={(e) => setF({ ...f, qty: e.target.value })} aria-label="Bundles" />
          <button className="btn-red">Request quotes</button>
        </form>
      </div>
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
  const phone = useIsPhone();
  if (phone) return <AppHome />;
  return <DesktopHome />;
}

function DesktopHome() {
  const newArrivals = products.filter((p) => p.isNew);
  const usStock = products.filter((p) => p.warehouseId);
  const onSale = products.filter((p) => p.salePct > 0).sort((a, b) => b.salePct - a.salePct);
  const topSuppliers = suppliers.filter((s) => s.verified).sort((a, b) => b.rating - a.rating).slice(0, 4);
  const store = useStore();
  const costs = loadCosts();
  const nextShared = sharedContainers().filter((s) => ["VIX-HOU", "XMN-LAX", "SPE-NYNJ"].includes(`${s.origin}-${s.port}`)).slice(0, 3);
  const catSwatch = { marble: "statuario", granite: "blue-bahia", quartzite: "taj-mahal", quartz: "quartz-snow", travertine: "travertine-classico", limestone: "jerusalem-gold", onyx: "honey-onyx", slate: "rustic-slate", sintered: "sintered-pietra" };

  return (
    <>
      <div className="home-top">
        <div className="wrap home-grid">
          <nav className="cat-side" aria-label="Stone types">
            <h2>Stone types</h2>
            {categories.map((c) => (
              <Link key={c.id} to={`/search?cat=${c.id}`}>
                <span>{c.name}</span>
                <span className="muted">{products.filter((p) => p.cat === c.id).length} ›</span>
              </Link>
            ))}
          </nav>
          <Banner />
          <UserPanel />
        </div>
      </div>

      <section className="wrap tiles">
        <Link to="/search?stock=origin" className="tile">
          <span className="option-num">Option 1</span>
          <b>Build your own container</b>
          <span>Up to {costs.containerBundles} bundles · you pick the US port</span>
        </Link>
        <Link to="/shared" className="tile">
          <span className="option-num">Option 2</span>
          <b>Join a shared container</b>
          <ul className="mini-sailings">
            {nextShared.map((s) => {
              const taken = s.filled + (store.sharedTaken[s.id] || 0);
              return (
                <li key={s.id}>
                  <span>{originById[s.origin].name} → {portById[s.port].name}</span>
                  <span className="fill"><i style={{ width: `${(taken / costs.containerBundles) * 100}%` }} /></span>
                </li>
              );
            })}
          </ul>
        </Link>
        <Link to="/search?stock=us" className="tile">
          <span className="option-num">Ready now</span>
          <b>US warehouse stock</b>
          <span>{warehouses.map((w) => w.name.split(" /")[0]).join(" · ")}</span>
        </Link>
        <Link to="/pricing" className="tile">
          <span className="option-num">Stonet Guarantee</span>
          <b>Inspected, insured, in escrow</b>
          <span>Seller paid only after you confirm delivery</span>
        </Link>
      </section>

      <Shelf title="New arrivals" items={newArrivals} seeAll="/search?new=1" />
      <Shelf title="Stock in US warehouses" items={usStock} seeAll="/search?stock=us" />

      <QuickQuote />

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
        <SectionTitle>Verified suppliers</SectionTitle>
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
