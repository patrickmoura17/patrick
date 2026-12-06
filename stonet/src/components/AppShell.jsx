import { useEffect, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { productById, varietyById } from "../data.js";
import { useStore } from "../store.jsx";

const icons = {
  home: <path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />,
  truck: <><path d="M2 6h11v10H2zM13 9h4.5l3.5 3.5V16h-8z" /><circle cx="6.5" cy="17.5" r="1.8" /><circle cx="17" cy="17.5" r="1.8" /></>,
  chat: <><path d="M4 5h16v11H9l-5 4z" /><path d="M8 9.5h8M8 12.5h5" /></>,
  box: <><rect x="2" y="6" width="20" height="13" rx="1" /><path d="M6.5 9v7M10.5 9v7M14.5 9v7M18.5 9v7" /></>,
  user: <><circle cx="12" cy="8" r="4" /><path d="M4 21c1.3-4 4.3-6 8-6s6.7 2 8 6" /></>,
  back: <path d="M15 4l-8 8 8 8" />,
  search: <><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4.5 4.5" /></>,
  more: <><circle cx="5" cy="12" r="1.3" fill="currentColor" /><circle cx="12" cy="12" r="1.3" fill="currentColor" /><circle cx="19" cy="12" r="1.3" fill="currentColor" /></>,
};
export const Ico = ({ name, size = 24, width = 1.9 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={width} strokeLinejoin="round" strokeLinecap="round">{icons[name]}</svg>
);

// Floating bottom menu on phones, like a native app. Hidden on a bundle,
// which has its own action bar.
export function TabBar() {
  const { container, user, inquiries, calls } = useStore();
  const { pathname, search } = useLocation();
  if (pathname.startsWith("/product/")) return null;
  const msgs = inquiries.length + calls.length;
  const tabs = [
    ["/", "Home", "home", pathname === "/"],
    ["/search?stock=us", "US stock", "truck", pathname === "/search" && search.includes("stock=us")],
    ["/account?tab=inquiries", "Messages", "chat", pathname === "/account" && /tab=(inquiries|calls)/.test(search)],
    ["/container", "Container", "box", pathname === "/container"],
    [user?.role === "seller" ? "/seller" : user ? "/account" : "/login", user ? "My Stonet" : "Sign in", "user", ["/login", "/seller"].includes(pathname) || (pathname === "/account" && !/tab=(inquiries|calls)/.test(search))],
  ];
  return (
    <nav className="tabbar" aria-label="App">
      {tabs.map(([to, label, icon, active]) => (
        <NavLink key={label} to={to} className={() => `tab ${active ? "active" : ""}`} aria-current={active ? "page" : undefined}>
          <span className="tab-icon">
            <Ico name={icon} />
            {icon === "box" && container.items.length > 0 && <b>{container.items.length}</b>}
            {icon === "chat" && msgs > 0 && <b>{msgs}</b>}
          </span>
          {label}
        </NavLink>
      ))}
    </nav>
  );
}

// Top bar on phones for every screen but Home: back, a search pill,
// the container and a menu.
export function AppTopBar() {
  const nav = useNavigate();
  const { pathname } = useLocation();
  const { container } = useStore();
  const [menu, setMenu] = useState(false);
  const [q, setQ] = useState("");
  useEffect(() => setMenu(false), [pathname]);
  if (pathname === "/") return null;
  const pid = pathname.startsWith("/product/") ? decodeURIComponent(pathname.slice(9)) : null;
  const p = pid && productById[pid];
  const placeholder = p ? varietyById[p.varietyId].name.toLowerCase() : "Search stone, supplier or country";
  return (
    <header className="app-top">
      <button className="app-icon-btn" onClick={() => (window.history.length > 1 ? nav(-1) : nav("/"))} aria-label="Back"><Ico name="back" /></button>
      <form className="app-search-pill" role="search" onSubmit={(e) => { e.preventDefault(); nav(`/search?q=${encodeURIComponent(q || (p ? varietyById[p.varietyId].name : ""))}`); }}>
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={placeholder} aria-label="Search" enterKeyHint="search" />
        <button aria-label="Search"><Ico name="search" size={20} /></button>
      </form>
      <Link to="/container" className="app-icon-btn" aria-label={`Container, ${container.items.length} bundles`}>
        <span className="tab-icon"><Ico name="box" />{container.items.length > 0 && <b>{container.items.length}</b>}</span>
      </Link>
      <button className="app-icon-btn" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-label="More"><Ico name="more" /></button>
      {menu && (
        <div className="app-menu" role="menu">
          <Link to="/" role="menuitem">Home</Link>
          <Link to="/shared" role="menuitem">Shared containers</Link>
          <Link to="/suppliers" role="menuitem">Suppliers</Link>
          <Link to="/rfq" role="menuitem">Request for quotation</Link>
          <Link to="/pricing" role="menuitem">Fees &amp; plans</Link>
          <Link to="/seller" role="menuitem">Sell on Stonet</Link>
          <Link to="/settings" role="menuitem">Freight settings</Link>
        </div>
      )}
    </header>
  );
}

const isStandalone = () => window.matchMedia?.("(display-mode: standalone)").matches || window.navigator.standalone === true;
const isIos = () => /iphone|ipad|ipod/i.test(navigator.userAgent);

// "Install Stonet" banner: Android/desktop Chrome get the real install
// prompt; iPhone gets the Share → Add to Home Screen hint.
export function InstallBanner() {
  const [prompt, setPrompt] = useState(null);
  const [show, setShow] = useState(false);
  useEffect(() => {
    let dismissed = false;
    try { dismissed = localStorage.getItem("stonet:install-dismissed") === "1"; } catch { /* ignore */ }
    if (dismissed || isStandalone()) return undefined;
    const onPrompt = (e) => { e.preventDefault(); setPrompt(e); setShow(true); };
    window.addEventListener("beforeinstallprompt", onPrompt);
    if (isIos()) setShow(true);
    return () => window.removeEventListener("beforeinstallprompt", onPrompt);
  }, []);
  if (!show) return null;
  const close = () => {
    setShow(false);
    try { localStorage.setItem("stonet:install-dismissed", "1"); } catch { /* ignore */ }
  };
  return (
    <div className="install-banner" role="region" aria-label="Install app">
      <img src="./icons/icon-192.png" alt="" width="40" height="40" />
      <div>
        <b>Get the Stonet app</b>
        <span>{prompt ? "Install it on your home screen. It opens full screen and works offline." : <>Tap <b>Share</b> then <b>Add to Home Screen</b>.</>}</span>
      </div>
      {prompt && <button className="btn-red" onClick={async () => { prompt.prompt(); await prompt.userChoice; close(); }}>Install</button>}
      <button className="install-close" onClick={close} aria-label="Dismiss">×</button>
    </div>
  );
}

export function registerServiceWorker() {
  if (!import.meta.env.PROD || !("serviceWorker" in navigator)) return;
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {
      // Not available here (for example inside a sandboxed preview frame)
    });
  });
}
