import { useState } from "react";
import { Link, NavLink, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { categories } from "../data.js";
import { useStore } from "../store.jsx";

export function Logo({ light = false }) {
  return (
    <Link to="/" className={`logo ${light ? "logo-light" : ""}`} aria-label="Stonet home">
      <svg width="34" height="34" viewBox="0 0 32 32" aria-hidden="true">
        <rect width="32" height="32" rx="7" fill="#1f3b3a" />
        <path d="M7 21l9-5 9 5-9 5z" fill="#d9b77e" />
        <path d="M7 15l9-5 9 5-9 5z" fill="#f4efe6" />
      </svg>
      <span>Stonet</span>
    </Link>
  );
}

export function SearchBar({ big = false }) {
  const [params] = useSearchParams();
  const [q, setQ] = useState(params.get("q") || "");
  const [cat, setCat] = useState(params.get("cat") || "");
  const nav = useNavigate();
  function submit(e) {
    e.preventDefault();
    const p = new URLSearchParams();
    if (q.trim()) p.set("q", q.trim());
    if (cat) p.set("cat", cat);
    nav(`/search?${p}`);
  }
  return (
    <form className={`searchbar ${big ? "searchbar-big" : ""}`} onSubmit={submit} role="search">
      <select value={cat} onChange={(e) => setCat(e.target.value)} aria-label="Stone type">
        <option value="">All stone</option>
        {categories.map((c) => (
          <option key={c.id} value={c.id}>{c.name}</option>
        ))}
      </select>
      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search slabs, tiles, quarries… e.g. calacatta slabs" aria-label="Search" />
      <button type="submit">Search</button>
    </form>
  );
}

export function Header() {
  const { rfqs, saved } = useStore();
  const open = rfqs.filter((r) => r.status === "Open").length;
  const { search } = useLocation();
  return (
    <header className="header">
      <div className="topbar">
        <div className="wrap topbar-inner">
          <span>Prices in USD · Ships worldwide by sea container (FOB / CIF)</span>
          <span className="topbar-links">
            <Link to="/suppliers">Find suppliers</Link>
            <Link to="/rfq">Post a buying request</Link>
          </span>
        </div>
      </div>
      <div className="wrap header-main">
        <Logo />
        <SearchBar key={search} />
        <nav className="header-actions">
          <NavLink to="/rfq" className="btn btn-accent">Get quotes</NavLink>
          <NavLink to="/account" className="header-icon" title="My Stonet">
            <span aria-hidden="true">◧</span> My Stonet
            {open + saved.length > 0 && <b className="pill">{open + saved.length}</b>}
          </NavLink>
        </nav>
      </div>
      <div className="catnav">
        <div className="wrap catnav-inner">
          {categories.map((c) => (
            <NavLink key={c.id} to={`/search?cat=${c.id}`}>{c.name}</NavLink>
          ))}
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <Logo light />
          <p className="muted-light">The worldwide marketplace for natural and engineered stone. Source directly from quarries, factories and distributors.</p>
        </div>
        <div>
          <h4>For buyers</h4>
          <Link to="/search">Browse products</Link>
          <Link to="/suppliers">Supplier directory</Link>
          <Link to="/rfq">Request for quotation</Link>
          <Link to="/account">My Stonet</Link>
        </div>
        <div>
          <h4>Stone types</h4>
          {categories.slice(0, 5).map((c) => (
            <Link key={c.id} to={`/search?cat=${c.id}`}>{c.name}</Link>
          ))}
        </div>
        <div>
          <h4>About this demo</h4>
          <p className="muted-light">A front-end prototype. Suppliers, prices and ratings are sample data, and requests are saved only in this browser.</p>
        </div>
      </div>
      <div className="wrap footer-bottom">© {new Date().getFullYear()} Stonet · Prototype</div>
    </footer>
  );
}

export function Stars({ value }) {
  return (
    <span className="stars" title={`${value} out of 5`}>
      ★ <b>{value.toFixed(1)}</b>
    </span>
  );
}

export function VerifiedBadge() {
  return <span className="badge badge-verified" title="Business licence and site audit checked">✓ Verified</span>;
}
