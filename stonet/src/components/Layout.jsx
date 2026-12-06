import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { categories, suppliers } from "../data.js";
import { useStore } from "../store.jsx";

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
  const { rfqs, saved } = useStore();
  const count = rfqs.filter((r) => r.status === "Open").length + saved.length;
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
          <Link to="/suppliers">Supplier directory</Link>
          <Link to="/rfq">Post a buying request</Link>
          <Link to="/account">My Stonet</Link>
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
            <NavLink to="/search" className="navlink" end>Inventory</NavLink>
            <NavLink to="/suppliers" className="navlink">Suppliers</NavLink>
            <NavLink to="/rfq" className="navlink">Buying requests</NavLink>
          </nav>
          <div className="mainbar-right">
            <button className="navlink" onClick={() => setSearchOpen(!searchOpen)} aria-expanded={searchOpen}>
              <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="7" fill="none" stroke="currentColor" strokeWidth="3" /><path d="M15 15l6 6" stroke="currentColor" strokeWidth="3" strokeLinecap="round" /></svg>
              <span className="hide-sm">Search</span>
            </button>
            <NavLink to="/account" className="navlink">
              <svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h2l2.4 10h11l2-7H7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" /><circle cx="9" cy="19.5" r="1.8" fill="currentColor" /><circle cx="17" cy="19.5" r="1.8" fill="currentColor" /></svg>
              <span className="hide-sm">My Stonet</span> ({count})
            </NavLink>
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
  const hubs = suppliers.filter((s) => s.verified).slice(0, 3);
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <h4>Sourcing hubs</h4>
          {hubs.map((s) => (
            <p key={s.id} className="footer-addr">
              <b>{s.country}:</b>
              <br />
              {s.city}
            </p>
          ))}
          <p className="footer-addr"><b>Support hours:</b><br />Monday to Friday, 8am to 6pm (UTC)</p>
        </div>
        <div>
          <h4>Contact us</h4>
          <p className="footer-addr"><b>Buyer support:</b><br />Use “Post a buying request” and we route it to matching suppliers.</p>
          <p className="footer-addr"><b>Become a supplier:</b><br />Quarries, factories and distributors can apply for verification.</p>
        </div>
        <div>
          <h4>Shop</h4>
          <Link to="/search?new=1">New arrivals</Link>
          <Link to="/search">Full inventory</Link>
          <Link to="/search?sale=1">On sale</Link>
          <Link to="/search?verified=1">Verified suppliers</Link>
          <Link to="/search?country=Brazil">Stock in Brazil</Link>
          <Link to="/search?country=Italy">Stock in Italy</Link>
        </div>
        <div>
          <h4>Information</h4>
          <Link to="/suppliers">Supplier directory</Link>
          <Link to="/rfq">How to buy</Link>
          {categories.slice(0, 4).map((c) => (
            <Link key={c.id} to={`/search?cat=${c.id}`}>{c.name}</Link>
          ))}
        </div>
        <div>
          <h4>My account</h4>
          <Link to="/account">My Stonet</Link>
          <Link to="/account">My buying requests</Link>
          <Link to="/account">Saved products</Link>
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
