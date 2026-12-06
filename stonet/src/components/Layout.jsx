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

export function Logo() {
  return (
    <Link to="/" className="logo" aria-label="Stonet home">
      <svg width="40" height="40" viewBox="0 0 32 32" aria-hidden="true">
        <path d="M4 21l12-6.5L28 21l-12 6.5z" fill="#9fb3c8" />
        <path d="M4 15.5L16 9l12 6.5L16 22z" fill="#fff" />
        <path d="M4 10l12-6.5L28 10 16 16.5z" fill="#d9e2ec" opacity="0.65" />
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

export function Header() {
  const { user, logout, container } = useStore();
  const inContainer = container.items.length;
  const { pathname, search } = useLocation();
  const [menu, setMenu] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobile, setMobile] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    setMenu(false);
    setSearchOpen(false);
    setMobile(false);
  }, [pathname, search]);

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
            {user ? (
              <>
                <Link to={user.role === "seller" ? "/seller" : "/account"} className="topbar-user">{user.role === "seller" ? "Seller" : "Buyer"}: {user.company || user.name}</Link>
                <button className="linklike" onClick={logout}>Sign out</button>
              </>
            ) : (
              <Link to="/login">Sign in / Register</Link>
            )}
          </span>
        </div>
      </div>
      <div className="mainbar">
        <div className="wrap mainbar-inner">
          <Logo />
          <nav className={`mainnav ${mobile ? "open" : ""}`} aria-label="Main">
            <div className="dropdown" ref={menuRef}>
              <button className={`navlink ${menu ? "active" : ""}`} onClick={() => setMenu(!menu)} aria-expanded={menu}>
                Stone types <span className="caret">▾</span>
              </button>
              {menu && (
                <div className="dropdown-menu">
                  {categories.map((c) => (
                    <Link key={c.id} to={`/search?cat=${c.id}`}>{c.name}</Link>
                  ))}
                </div>
              )}
            </div>
            <NavLink to="/search" className={() => `navlink ${pathname === "/search" && !search.includes("stock=") ? "active" : ""}`} end>Inventory</NavLink>
            <NavLink to="/shared" className="navlink">Shared containers</NavLink>
            <NavLink to="/search?stock=us" className={() => `navlink ${pathname === "/search" && search.includes("stock=") ? "active" : ""}`}>US stock</NavLink>
            <NavLink to="/suppliers" className="navlink">Suppliers</NavLink>
            <NavLink to="/rfq" className="navlink">Buying requests</NavLink>
          </nav>
          <div className="mainbar-right">
            <button className="navlink" onClick={() => setSearchOpen(!searchOpen)} aria-expanded={searchOpen}>
              <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="7" fill="none" stroke="currentColor" strokeWidth="3" /><path d="M15 15l6 6" stroke="currentColor" strokeWidth="3" strokeLinecap="round" /></svg>
              <span className="hide-sm">Search</span>
            </button>
            <NavLink to="/container" className="navlink container-link">
              <svg width="18" height="15" viewBox="0 0 30 24" aria-hidden="true"><rect x="1.5" y="4" width="27" height="16" fill="none" stroke="currentColor" strokeWidth="2.4" /><path d="M7 7v10M12 7v10M17 7v10M22 7v10" stroke="currentColor" strokeWidth="1.8" /></svg>
              <span className="hide-sm">Container</span> ({inContainer})
            </NavLink>
            <NavLink to="/account" className="navlink hide-sm">My Stonet</NavLink>
            <button className="burger" onClick={() => setMobile(!mobile)} aria-label="Menu" aria-expanded={mobile}>
              <span /><span /><span />
            </button>
          </div>
        </div>
      </div>
      {searchOpen && (
        <div className="search-panel">
          <div className="wrap">
            <SearchBar autoFocus onDone={() => setSearchOpen(false)} />
          </div>
        </div>
      )}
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
      <Link to="/rfq" className="float-contact">
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h16v12H8l-4 4z" fill="currentColor" /></svg>
        Get a quote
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
