import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { categories } from "../data.js";
import { useStore } from "../store.jsx";
import { states } from "../logistics.js";

export function StatePicker({ label = "Deliver to", className = "" }) {
  const { prefs, setPref } = useStore();
  return (
    <label className={`state-picker ${className}`}>
      <span>{label}</span>
      <select value={prefs.stateId} onChange={(e) => setPref("stateId", e.target.value)}>
        {states.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
      </select>
    </label>
  );
}

export function Logo({ dark = false }) {
  return (
    <Link to="/" className={`logo ${dark ? "logo-dark" : ""}`} aria-label="Stonet home">
      <svg width="40" height="40" viewBox="0 0 32 32" aria-hidden="true">
        <path d="M4 21l12-6.5L28 21l-12 6.5z" fill={dark ? "#54697e" : "#9fb3c8"} />
        <path d="M4 15.5L16 9l12 6.5L16 22z" fill={dark ? "#2c3e50" : "#fff"} />
        <path d="M4 10l12-6.5L28 10 16 16.5z" fill={dark ? "#9fb3c8" : "#d9e2ec"} opacity="0.65" />
      </svg>
      <span className="logo-text">
        <b>Stonet</b>
        <small>Worldwide stone</small>
      </span>
    </Link>
  );
}

export function SearchBar({ autoFocus = false, onDone }) {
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
    onDone?.();
  }
  return (
    <form className="searchbar" onSubmit={submit} role="search">
      <select value={cat} onChange={(e) => setCat(e.target.value)} aria-label="Stone type">
        <option value="">All stone</option>
        {categories.map((c) => (
          <option key={c.id} value={c.id}>{c.name}</option>
        ))}
      </select>
      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search stone, supplier or country… e.g. calacatta" aria-label="Search" autoFocus={autoFocus} />
      <button type="submit">Search</button>
    </form>
  );
}

const Icon = {
  user: <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4.2" fill="none" stroke="currentColor" strokeWidth="1.9" /><path d="M3.5 21c1.4-4.2 4.6-6.2 8.5-6.2s7.1 2 8.5 6.2" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" /></svg>,
  orders: <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.9" /><path d="M8 8h8M8 12h8M8 16h5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" /></svg>,
  container: <svg width="24" height="22" viewBox="0 0 30 24" aria-hidden="true"><rect x="1.5" y="4" width="27" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" /><path d="M7 7v10M12 7v10M17 7v10M22 7v10" stroke="currentColor" strokeWidth="1.7" /></svg>,
  menu: <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" /></svg>,
};

export function Header() {
  const { user, logout, container } = useStore();
  const inContainer = container.items.length;
  const { pathname, search } = useLocation();
  const [menu, setMenu] = useState(false);
  const menuRef = useRef(null);
  const onSearch = pathname === "/search";
  const stockView = onSearch && search.includes("stock=");

  useEffect(() => setMenu(false), [pathname, search]);
  useEffect(() => {
    const close = (e) => menuRef.current && !menuRef.current.contains(e.target) && setMenu(false);
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  return (
    <header className="header">
      <div className="topbar">
        <div className="wrap topbar-inner">
          <StatePicker />
          <span className="topbar-links">
            <Link to="/pricing">Fees &amp; plans</Link>
            <Link to="/seller">Sell on Stonet</Link>
            <Link to="/rfq">Get quotes</Link>
            {user && <button className="linklike" onClick={logout}>Sign out</button>}
          </span>
        </div>
      </div>
      <div className="headbar">
        <div className="wrap headbar-inner">
          <Logo dark />
          <div className="head-search"><SearchBar /></div>
          <nav className="head-actions" aria-label="Account">
            <Link to={user ? (user.role === "seller" ? "/seller" : "/account") : "/login"} className="head-action">
              {Icon.user}
              <span>{user ? <><small>{user.role === "seller" ? "Seller" : "Buyer"}</small>{user.company || user.name}</> : <><small>Welcome</small>Sign in</>}</span>
            </Link>
            <Link to="/account?tab=orders" className="head-action">
              {Icon.orders}
              <span><small>My</small>Orders</span>
            </Link>
            <Link to="/container" className="head-action">
              <span className="icon-badge">{Icon.container}{inContainer > 0 && <b>{inContainer}</b>}</span>
              <span><small>My</small>Container</span>
            </Link>
          </nav>
        </div>
      </div>
      <div className="catbar">
        <div className="wrap catbar-inner">
          <div className="dropdown" ref={menuRef}>
            <button className={`cat-toggle ${menu ? "active" : ""}`} onClick={() => setMenu(!menu)} aria-expanded={menu}>
              {Icon.menu} <span>All categories</span>
            </button>
            {menu && (
              <div className="dropdown-menu">
                {categories.map((c) => (
                  <Link key={c.id} to={`/search?cat=${c.id}`}>{c.name}</Link>
                ))}
              </div>
            )}
          </div>
          <nav className="catnav" aria-label="Main">
            <NavLink to="/search" className={() => `navlink ${onSearch && !stockView ? "active" : ""}`} end>Inventory</NavLink>
            <NavLink to="/shared" className="navlink">Shared containers</NavLink>
            <NavLink to="/search?stock=us" className={() => `navlink ${stockView ? "active" : ""}`}>US stock</NavLink>
            <NavLink to="/suppliers" className="navlink">Suppliers</NavLink>
            <NavLink to="/rfq" className="navlink">Buying requests</NavLink>
            <NavLink to="/pricing" className="navlink catnav-right">Stonet Guarantee</NavLink>
          </nav>
        </div>
      </div>
    </header>
  );
}

export function SectionTitle({ children, as: Tag = "h2" }) {
  return (
    <div className="section-title">
      <Tag>{children}</Tag>
    </div>
  );
}

export function LoadMore({ onClick, to, children = "+ load more products" }) {
  return (
    <div className="loadmore">
      {to ? <Link to={to} className="btn-outline">{children}</Link> : <button className="btn-outline" onClick={onClick}>{children}</button>}
    </div>
  );
}

export function Flag({ flag, label }) {
  return (
    <span className="flag-line">
      <span className="flag" aria-hidden="true">{flag}</span>
      {label}
    </span>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <h4>Main lanes</h4>
          <p className="footer-addr"><b>Brazil → Houston</b><br />Vitória to the Gulf</p>
          <p className="footer-addr"><b>Xiamen → Los Angeles</b><br />China to the West Coast</p>
          <p className="footer-addr"><b>Carrara → New York</b><br />La Spezia to NY/NJ</p>
          <p className="footer-addr"><b>Support hours:</b><br />Monday to Friday, 8am to 6pm (UTC)</p>
        </div>
        <div>
          <h4>Contact us</h4>
          <p className="footer-addr"><b>Buyers:</b><br />Buy by the bundle, fill your own container or share one, and get it trucked to your door.</p>
          <p className="footer-addr"><b>Exporters:</b><br />List bundles FOB, or consign them to our NY, Houston, Kansas City and San Francisco warehouses.</p>
        </div>
        <div>
          <h4>Shop</h4>
          <Link to="/search?new=1">New arrivals</Link>
          <Link to="/search">Full inventory</Link>
          <Link to="/search?sale=1">On sale</Link>
          <Link to="/search?verified=1">Verified suppliers</Link>
          <Link to="/search?stock=us">Stock in US warehouses</Link>
          <Link to="/shared">Shared containers</Link>
        </div>
        <div>
          <h4>Information</h4>
          <Link to="/pricing">How it works · fees</Link>
          <Link to="/suppliers">Supplier directory</Link>
          <Link to="/settings">Cost assumptions</Link>
          {categories.slice(0, 4).map((c) => (
            <Link key={c.id} to={`/search?cat=${c.id}`}>{c.name}</Link>
          ))}
        </div>
        <div>
          <h4>My account</h4>
          <Link to="/login">Sign in / Register</Link>
          <Link to="/account">Orders &amp; tracking</Link>
          <Link to="/container">My container</Link>
          <Link to="/seller">Seller portal</Link>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="wrap">© {new Date().getFullYear()} Stonet. Prototype with sample data: suppliers, prices and ratings are illustrative.</div>
      </div>
      <Link to="/rfq" className="float-contact" aria-label="Get a quote">
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h16v12H8l-4 4z" fill="currentColor" /></svg>
        <span className="float-label">Get a quote</span>
      </Link>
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
