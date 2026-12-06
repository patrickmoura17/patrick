import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { categoryById, money, productById, products, supplierById } from "../data.js";
import { useStore } from "../store.jsx";
import AppCard from "../components/AppCard.jsx";
import StoneSwatch from "../components/StoneSwatch.jsx";
import { Ico } from "../components/AppShell.jsx";

const chips = [
  ["all", "All", "♦"],
  ["us", "US local stock", "🇺🇸"],
  ["deals", "Top deals", "%"],
  ["new", "New arrivals", "✦"],
  ["verified", "Verified", "✓"],
];
const filters = {
  all: () => true,
  us: (p) => p.warehouseId,
  deals: (p) => p.salePct > 0,
  new: (p) => p.isNew,
  verified: (p) => supplierById[p.supplierId].verified,
};

// Cheapest bundle in a stone type, for "keep looking" cards
const cheapestIn = (cat, not) => products.filter((x) => x.cat === cat && x.id !== not).sort((a, b) => a.perSqft - b.perSqft)[0];

function KeepLooking() {
  const { viewed = [] } = useStore();
  const seen = viewed.map((id) => productById[id]).filter(Boolean);
  const cards = [];
  if (seen.length) {
    cards.push({ p: seen[0], label: "Browsing history", to: `/product/${seen[0].id}` });
    for (const cat of [...new Set(seen.map((x) => x.cat))].slice(0, 3)) {
      const p = cheapestIn(cat, seen[0].id);
      if (p) cards.push({ p, label: `Keep looking for ${categoryById[cat].name}`, to: `/search?cat=${cat}&sort=priceAsc` });
    }
  }
  for (const cat of ["marble", "quartzite", "granite", "travertine"]) {
    if (cards.length >= 5) break;
    if (cards.some((c) => c.p.cat === cat)) continue;
    const p = cheapestIn(cat);
    cards.push({ p, label: `Popular in ${categoryById[cat].name}`, to: `/search?cat=${cat}` });
  }
  return (
    <div className="keep-row" aria-label="Keep looking">
      {cards.map(({ p, label, to }) => (
        <Link key={label} to={to} className="keep-card">
          <span className="keep-media">
            <StoneSwatch varietyId={p.varietyId} seed={p.seed} finish={p.finish} rounded={false} />
            <b>{money(p.perSqft, true)}</b>
          </span>
          <span className="keep-label">{label}</span>
        </Link>
      ))}
    </div>
  );
}

export default function AppHome() {
  const nav = useNavigate();
  const [q, setQ] = useState("");
  const [chip, setChip] = useState("all");
  const [n, setN] = useState(10);
  const sentinel = useRef(null);
  const feed = useMemo(() => products.filter(filters[chip]).sort((a, b) => b.sold * b.rating - a.sold * a.rating), [chip]);

  // Load more as the end of the feed scrolls into view
  useEffect(() => {
    const el = sentinel.current;
    if (!el || !("IntersectionObserver" in window)) return undefined;
    const io = new IntersectionObserver((e) => e[0].isIntersecting && setN((x) => x + 10), { rootMargin: "600px" });
    io.observe(el);
    return () => io.disconnect();
  }, [chip]);

  return (
    <div className="app-home">
      <div className="app-home-head">
        <nav className="app-toptabs" aria-label="Browse">
          <Link to="/" className="active" aria-current="page">Products</Link>
          <Link to="/suppliers">Suppliers</Link>
          <Link to="/shared">Shared containers</Link>
          <Link to="/search?stock=us">US stock</Link>
        </nav>
        <form className="app-searchbar" role="search" onSubmit={(e) => { e.preventDefault(); nav(`/search?q=${encodeURIComponent(q)}`); }}>
          <span className="app-searchbar-logo" aria-hidden="true">
            <svg width="26" height="26" viewBox="0 0 32 32"><path d="M4 21l12-6.5L28 21l-12 6.5z" fill="#c4572a" /><path d="M4 15.5L16 9l12 6.5L16 22z" fill="#1d2530" /><path d="M4 10l12-6.5L28 10 16 16.5z" fill="#a79c8d" opacity="0.75" /></svg>
          </span>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="calacatta, blue bahia, travertine…" aria-label="Search stone" enterKeyHint="search" />
          <button aria-label="Search"><Ico name="search" size={22} width={2.2} /></button>
        </form>
      </div>

      <div className="quick-row">
        <Link to="/search" className="quick">
          <span className="quick-ico" aria-hidden="true"><svg viewBox="0 0 32 32" width="30" height="30"><rect x="3" y="3" width="12" height="12" rx="3" fill="#e9824b" /><rect x="17" y="3" width="12" height="12" rx="3" fill="#f5c3a5" /><rect x="3" y="17" width="12" height="12" rx="3" fill="#c4572a" /><rect x="17" y="17" width="12" height="12" rx="3" fill="#e9824b" /></svg></span>
          Source by stone type
        </Link>
        <Link to="/rfq" className="quick">
          <span className="quick-ico" aria-hidden="true"><svg viewBox="0 0 32 32" width="30" height="30"><circle cx="16" cy="16" r="13" fill="#fbe1d2" /><circle cx="16" cy="16" r="9" fill="none" stroke="#c4572a" strokeWidth="2.5" /><circle cx="16" cy="16" r="3.5" fill="#c4572a" /></svg></span>
          Request for quotation
        </Link>
        <Link to="/shared" className="quick">
          <span className="quick-ico" aria-hidden="true"><svg viewBox="0 0 32 32" width="30" height="30"><rect x="2" y="9" width="28" height="16" rx="2" fill="#c4572a" /><path d="M8 12v10M13 12v10M18 12v10M23 12v10" stroke="#fbe1d2" strokeWidth="2" /></svg></span>
          Share a container
        </Link>
      </div>

      <KeepLooking />

      <div className="chip-row" role="tablist" aria-label="Filter">
        {chips.map(([id, label, ico]) => (
          <button key={id} role="tab" aria-selected={chip === id} className={`fchip ${chip === id ? "active" : ""}`} onClick={() => { setChip(id); setN(10); }}>
            <span aria-hidden="true" className="fchip-ico">{ico}</span>{label}
          </button>
        ))}
      </div>

      <div className="masonry">
        {feed.slice(0, n).map((p) => <AppCard key={p.id} p={p} />)}
      </div>
      {n < feed.length ? (
        <div ref={sentinel} className="feed-more"><button className="btn-pill" onClick={() => setN(n + 10)}>Load more</button></div>
      ) : (
        <p className="feed-end muted">You've seen all {feed.length} bundles</p>
      )}
    </div>
  );
}

