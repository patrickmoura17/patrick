import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { useStore } from "../store.jsx";

const icons = {
  home: <path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />,
  shop: <><rect x="3" y="4" width="7" height="7" rx="1" /><rect x="14" y="4" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></>,
  ship: <path d="M3 15l2 5h14l2-5zM6 15V8h12v7M9 8V5h6v3" />,
  box: <><rect x="2" y="6" width="20" height="13" /><path d="M6.5 9v7M10.5 9v7M14.5 9v7M18.5 9v7" /></>,
  user: <><circle cx="12" cy="8" r="4" /><path d="M4 21c1.3-4 4.3-6 8-6s6.7 2 8 6" /></>,
};

// Bottom tab bar shown on phones, like a native app
export function TabBar() {
  const { container, user } = useStore();
  const { pathname } = useLocation();
  const tabs = [
    ["/", "Home", "home", pathname === "/"],
    ["/search", "Inventory", "shop", pathname === "/search" || pathname.startsWith("/product")],
    ["/shared", "Shared", "ship", pathname === "/shared"],
    ["/container", "Container", "box", pathname === "/container"],
    [user?.role === "seller" ? "/seller" : user ? "/account" : "/login", user ? "Account" : "Sign in", "user", ["/account", "/login", "/seller"].includes(pathname)],
  ];
  return (
    <nav className="tabbar" aria-label="App">
      {tabs.map(([to, label, icon, active]) => (
        <NavLink key={label} to={to} className={() => `tab ${active ? "active" : ""}`} aria-current={active ? "page" : undefined}>
          <span className="tab-icon">
            <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" strokeLinecap="round">{icons[icon]}</svg>
            {icon === "box" && container.items.length > 0 && <b>{container.items.length}</b>}
          </span>
          {label}
        </NavLink>
      ))}
    </nav>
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
