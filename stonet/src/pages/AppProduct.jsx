import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { categoryById, money, products, supplierById, varietyById } from "../data.js";
import { landedCost, loadCosts, originById, portById, rankPorts, sharedContainers, stateById, usPorts, warehouseById } from "../logistics.js";
import { useStore } from "../store.jsx";
import StoneSwatch from "../components/StoneSwatch.jsx";
import AppCard, { bundleTitle } from "../components/AppCard.jsx";
import InquiryModal from "../components/InquiryModal.jsx";
import VideoCallModal from "../components/VideoCallModal.jsx";
import CostBreakdown from "../components/CostBreakdown.jsx";
import { StatePicker } from "../components/Layout.jsx";
import { Lightbox } from "./Product.jsx";

const YEAR = new Date().getFullYear();
const logoColors = ["#1d2530", "#c4572a", "#2f6f5a", "#3b5a8a", "#8a5a2b", "#6b3f6e"];
const logoBg = (id) => logoColors[[...id].reduce((s, c) => s + c.charCodeAt(0), 0) % logoColors.length];
const n2 = (x) => x.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const n3 = (x) => x.toLocaleString("en-US", { minimumFractionDigits: 3, maximumFractionDigits: 3 });
const sections = [["overview", "Overview"], ["slabs", "Slabs"], ["shipping", "Shipping"], ["supplier", "Supplier"], ["more", "Recommended"]];

// "$6.84" -> $ 6 84, cents raised like a price tag
function Price({ value }) {
  const [d, c] = value.toFixed(2).split(".");
  return <span className="tag-price"><small>$</small>{Number(d).toLocaleString("en-US")}<sup>{c}</sup></span>;
}

export default function AppProduct({ p }) {
  const store = useStore();
  const { prefs, container, isSaved, toggleSaved } = store;
  const nav = useNavigate();
  const [slide, setSlide] = useState(0);
  const [zoom, setZoom] = useState(false);
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState("shared");
  const [portChoice, setPortChoice] = useState("");
  const [modal, setModal] = useState(null);
  const [toast, setToast] = useState(null);
  const [escrowNote, setEscrowNote] = useState(true);
  const [active, setActive] = useState("overview");
  const strip = useRef(null);

  const sup = supplierById[p.supplierId];
  const v = varietyById[p.varietyId];
  const cat = categoryById[p.cat];
  const origin = originById[p.origin];
  const costs = loadCosts();
  const wh = p.warehouseId && warehouseById[p.warehouseId];
  const inContainer = container.items.includes(p.id);

  const views = [
    ...p.slabList.map((s) => ({ seed: p.seed + s.no * 17, label: `Slab ${s.no}` })),
    { seed: p.seed + 900, label: "Close-up" },
    { seed: p.seed + 917, label: "Bundle edge" },
  ];
  const items = mode === "own" ? Array(costs.containerBundles).fill(p).filter((_, i, a) => a.slice(0, i + 1).reduce((s, x) => s + x.weightLb, 0) <= costs.containerMaxLb) : [p];
  const ranked = wh ? null : rankPorts({ items, mode, stateId: prefs.stateId, costs });
  const portId = wh ? null : portChoice || ranked[0].port.id;
  const result = wh ? landedCost({ items: [p], mode: "warehouse", stateId: prefs.stateId, costs }) : ranked.find((r) => r.port.id === portId);
  const sailings = wh ? [] : sharedContainers().filter((s) => s.origin === p.origin).slice(0, 3);
  const siblings = products.filter((x) => x.varietyId === p.varietyId).slice(0, 8);
  const related = products.filter((x) => x.id !== p.id && x.varietyId !== p.varietyId && x.cat === p.cat).slice(0, 8);
  const otherFinish = (f) => siblings.find((x) => x.finish === f && x.thickness === p.thickness) || siblings.find((x) => x.finish === f);
  const otherThick = (t) => siblings.find((x) => x.thickness === t && x.finish === p.finish) || siblings.find((x) => x.thickness === t);

  useEffect(() => { store.addViewed(p.id); }, [p.id]); // eslint-disable-line react-hooks/exhaustive-deps

  // Highlight the section tab for the part of the page in view
  useEffect(() => {
    const onScroll = () => {
      let cur = "overview";
      for (const [id] of sections) {
        const el = document.getElementById(`sec-${id}`);
        if (el && el.getBoundingClientRect().top < 140) cur = id;
      }
      setActive(cur);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const t = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  function add() {
    const m = wh ? "warehouse" : mode;
    const why = store.addToContainer(p, m);
    if (why) setToast({ bad: true, text: why });
    else {
      if (!wh) store.setContainer({ portId });
      setToast({ text: wh ? "Added to your order" : mode === "own" ? "Added to your container" : "Space reserved on a shared container" });
    }
  }

  const onStrip = () => {
    const el = strip.current;
    if (el) setSlide(Math.round(el.scrollLeft / el.clientWidth));
  };

  const primary = inContainer ? "In container ›" : wh ? "Add to order" : mode === "own" ? "Add to container" : "Reserve space";

  return (
    <div className="app-product">
      <div className="ap-gallery">
        <div className="ap-strip" ref={strip} onScroll={onStrip}>
          {views.map((t, i) => (
            <button key={t.label} className="ap-slide" onClick={() => { setSlide(i); setZoom(true); }} aria-label={`${t.label}, enlarge`}>
              <StoneSwatch varietyId={p.varietyId} seed={t.seed} finish={p.finish} rounded={false} />
            </button>
          ))}
        </div>
        <span className="ap-count">{slide + 1}/{views.length} · {views[slide].label}</span>
        {wh && <span className="acard-tag us ap-tag">US stock</span>}
        <button className={`ap-heart ${isSaved(p.id) ? "on" : ""}`} onClick={() => toggleSaved(p.id)} aria-pressed={isSaved(p.id)} aria-label={isSaved(p.id) ? "Remove from saved" : "Save bundle"}>{isSaved(p.id) ? "♥" : "♡"}</button>
      </div>

      <section className="ap-block" id="sec-overview">
        <div className="ap-title-row">
          <h1 className={`ap-title ${open ? "open" : ""}`}>{bundleTitle(p)} · block {p.block}, bundle {p.bundle}</h1>
          <button className="ap-more" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? "Show less" : "Show full title"}>{open ? "⌃" : "⌄"}</button>
        </div>
        <Link to={`/supplier/${sup.id}`} className="ap-reviews">See supplier reviews ({sup.reviews})</Link>

        <div className="ap-pricebox">
          <div className="ap-price-line">
            <Price value={p.perSqft} /><span className="ap-unit">/ sq ft</span>
            {p.wasPerSqft && <s>{money(p.wasPerSqft, true)}</s>}
          </div>
          <div className="ap-moq">Min. order: 1 bundle · {money(p.priceTotal)}</div>
          <div className="ap-moq sub">{p.slabs} slabs · {n3(p.sqftExact)} sq ft</div>
          <div className="ap-pricebox-foot">
            <span>{wh ? "US warehouse price, duties paid" : `FOB ${origin.name}`}</span>
            {p.samples ? <button className="ap-outline" onClick={() => setModal("sample")}>Get sample</button> : <button className="ap-outline" onClick={() => setModal("call")}>Video call</button>}
          </div>
        </div>

        <div className="ap-badges">
          <span className="ap-badge amber">{sup.responseRate}% response rate · ≤{sup.responseHours}h</span>
          <span className="ap-badge">{sup.certs.slice(0, 2).join(" · ")} certified</span>
        </div>

        {escrowNote && (
          <div className="ap-note">
            <span className="ap-note-ico" aria-hidden="true">$</span>
            <p>Your payment stays in Stonet escrow until you confirm delivery. <Link to="/pricing">How it works</Link></p>
            <button onClick={() => setEscrowNote(false)} aria-label="Dismiss">×</button>
          </div>
        )}
      </section>

      <Link to={`/supplier/${sup.id}`} className="ap-block ap-supplier">
        <span className="ap-logo" style={{ background: logoBg(sup.id) }} aria-hidden="true">{sup.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}</span>
        <span className="ap-supplier-main">
          <span className="ap-supplier-name">{sup.verified && <b className="verified">Verified Supplier: </b>}{sup.name}</span>
          <span className="ap-supplier-sub">✓ {sup.type} · {sup.flag} {sup.country}</span>
          <span className="ap-supplier-tags">
            <i>Loads at {originById[sup.originPort].name}</i>
            <i>★ {sup.rating.toFixed(1)}</i>
            <i>{YEAR - sup.since} yrs in business</i>
          </span>
        </span>
        <span className="ap-chev" aria-hidden="true">›</span>
      </Link>

      <section className="ap-block">
        <h2 className="ap-h">Other bundles of {v.name} <Link to={`/search?q=${encodeURIComponent(v.name)}`} aria-label="All bundles">›</Link></h2>
        <div className="ap-swatches">
          {siblings.map((x) => (
            <Link key={x.id} to={`/product/${x.id}`} className={`ap-swatch ${x.id === p.id ? "active" : ""}`} aria-label={`Bundle ${x.bundle}, ${x.finish}, ${money(x.perSqft, true)} per sq ft`}>
              <StoneSwatch varietyId={x.varietyId} seed={x.seed} finish={x.finish} rounded={false} />
            </Link>
          ))}
        </div>
        <h2 className="ap-h">Finish</h2>
        <div className="ap-opts">
          {p.finishes.map((f) => {
            const t = otherFinish(f);
            return t ? <Link key={f} to={`/product/${t.id}`} replace className={`ap-opt ${f === p.finish ? "active" : ""}`}>{f}</Link> : <span key={f} className="ap-opt off">{f}</span>;
          })}
        </div>
        <h2 className="ap-h">Thickness</h2>
        <div className="ap-opts">
          {["2 cm", "3 cm"].map((t) => {
            const x = otherThick(t);
            return x ? <Link key={t} to={`/product/${x.id}`} replace className={`ap-opt ${t === p.thickness ? "active" : ""}`}>{t}</Link> : <span key={t} className="ap-opt off">{t}</span>;
          })}
        </div>
        {!wh && (
          <>
            <h2 className="ap-h">How to ship</h2>
            <div className="ap-opts">
              <button className={`ap-opt ${mode === "shared" ? "active" : ""}`} onClick={() => setMode("shared")}>Shared container</button>
              <button className={`ap-opt ${mode === "own" ? "active" : ""}`} onClick={() => setMode("own")}>Own container · up to {costs.containerBundles}</button>
            </div>
          </>
        )}
        <a href="#sec-shipping" onClick={(e) => { e.preventDefault(); document.getElementById("sec-shipping")?.scrollIntoView({ behavior: "smooth" }); }} className="ap-delivered">
          <span>Delivered to {stateById[prefs.stateId].name}</span>
          <b>{money(result.perSqft, true)}/sq ft</b>
          <span className="ap-chev" aria-hidden="true">›</span>
        </a>
      </section>

      <nav className="ap-tabs" aria-label="Sections">
        {sections.map(([id, label]) => (
          <a key={id} href={`#sec-${id}`} className={active === id ? "active" : ""} onClick={(e) => { e.preventDefault(); document.getElementById(`sec-${id}`)?.scrollIntoView({ behavior: "smooth" }); }}>{label}</a>
        ))}
      </nav>

      <section className="ap-block" id="sec-slabs">
        <h2 className="ap-h2">Slabs in this bundle</h2>
        <dl className="ap-specs">
          <div><dt>Quality</dt><dd>{p.grade}</dd></div>
          <div><dt>Block / bundle</dt><dd>{p.block} / {p.bundle}</dd></div>
          <div><dt>Average size</dt><dd>{n2(p.avgL)}" × {n2(p.avgH)}"</dd></div>
          <div><dt>Weight</dt><dd>{p.weightLb.toLocaleString()} lb</dd></div>
          <div><dt>Origin</dt><dd>{sup.flag} {p.country}</dd></div>
          <div><dt>Location</dt><dd>{wh ? `${wh.city} warehouse` : `loads at ${origin.name}`}</dd></div>
        </dl>
        <table className="slab-table ap-slab-table">
          <thead><tr><th>#</th><th>L(")</th><th>H(")</th><th>Sq ft</th></tr></thead>
          <tbody>{p.slabList.map((s) => <tr key={s.no}><td>{s.no}</td><td>{n2(s.L)}</td><td>{n2(s.H)}</td><td>{n3(s.sqft)}</td></tr>)}</tbody>
          <tfoot><tr><th colSpan="3">Total</th><td>{n3(p.sqftExact)}</td></tr></tfoot>
        </table>
      </section>

      <section className="ap-block" id="sec-shipping">
        <h2 className="ap-h2">Shipping to you</h2>
        <StatePicker />
        {wh ? (
          <p className="muted small">Already in the US, duties paid. Goes by truck from {wh.city} with a forklift for unloading.</p>
        ) : (
          <label className="port-pick">US port of entry
            <select value={portId} onChange={(e) => setPortChoice(e.target.value)}>
              {usPorts.map((x) => {
                const r = ranked.find((y) => y.port.id === x.id);
                return <option key={x.id} value={x.id}>{x.name} · {money(r.perSqft, true)}/sq ft{r === ranked[0] ? " (cheapest)" : ""}</option>;
              })}
            </select>
          </label>
        )}
        <CostBreakdown result={result} title={`To ${stateById[prefs.stateId].name}${portId ? ` via ${portById[portId].name}` : ""}`} />
        {sailings.length > 0 && (
          <div className="ap-sailings">
            <h3>Shared containers from {origin.name}</h3>
            {sailings.map((s) => {
              const taken = s.filled + (store.sharedTaken[s.id] || 0);
              return (
                <div key={s.id} className="ap-sailing">
                  <span><b>→ {portById[s.port].name}</b><small>Departs {s.depart} · book by {s.cutoff}</small></span>
                  <span className="fill"><i style={{ width: `${(taken / costs.containerBundles) * 100}%` }} /></span>
                  <small>{costs.containerBundles - taken} free</small>
                </div>
              );
            })}
            <Link to={`/shared?origin=${p.origin}`}>All shared containers ›</Link>
          </div>
        )}
      </section>

      <section className="ap-block ap-company" id="sec-supplier">
        <div className="ap-company-head">
          <span className="ap-logo lg" style={{ background: logoBg(sup.id) }} aria-hidden="true">{sup.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}</span>
          <div>
            <Link to={`/supplier/${sup.id}`} className="ap-company-name">{sup.name}</Link>
            <b className="ap-company-type">{sup.type}</b>
            <span className="muted">★ {sup.rating.toFixed(1)} · {sup.reviews} reviews · since {sup.since}</span>
            <span className="muted">⌖ {sup.city}, {sup.country}</span>
          </div>
          {sup.verified && <span className="verified ap-verified">Verified</span>}
        </div>
        <div className="ap-overview">
          <h3>Company overview</h3>
          <dl>
            <div><dd>≤{sup.responseHours}h</dd><dt>Response time</dt></div>
            <div><dd>{sup.responseRate}%</dd><dt>Response rate</dt></div>
            <div><dd>{sup.employees}</dd><dt>Staff</dt></div>
            <div><dd>{p.leadDays} days</dd><dt>Ready to load</dt></div>
            <div><dd>{sup.certs.length}</dd><dt>Certifications</dt></div>
            <div><dd>{originById[sup.originPort].name}</dd><dt>Loading port</dt></div>
          </dl>
          <p className="muted small">{sup.about}</p>
          <div className="ap-company-btns">
            <Link to={`/supplier/${sup.id}`} className="ap-outline">Visit store</Link>
            <button className="ap-outline" onClick={() => setModal("call")}>Video call</button>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="ap-block" id="sec-more">
          <h2 className="ap-h2">More {cat.name.toLowerCase()} bundles</h2>
          <div className="masonry">{related.map((x) => <AppCard key={x.id} p={x} />)}</div>
        </section>
      )}

      <div className="ap-actionbar">
        <Link to={`/supplier/${sup.id}`} className="ap-store">
          <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"><path d="M4 9l1.5-5h13L20 9M4 9v11h16V9M4 9c0 1.7 1.3 3 3 3s3-1.3 3-3c0 1.7 1.3 3 2 3s3-1.3 3-3c0 1.7 1.3 3 3 3s2-1.3 2-3M10 20v-4h4v4" /></svg>
          Store
        </Link>
        <button className="ap-chat" onClick={() => setModal("inquiry")}>
          <span className="ap-chat-avatar" style={{ background: logoBg(sup.id) }} aria-hidden="true">{sup.name[0]}</span>
          Chat now
        </button>
        <button className="ap-primary" onClick={() => (inContainer ? nav("/container") : add())}>{primary}</button>
      </div>

      {toast && (
        <div className={`ap-toast ${toast.bad ? "bad" : ""}`} role="status">
          {toast.text}
          {!toast.bad && <Link to="/container">View ›</Link>}
        </div>
      )}
      {zoom && <Lightbox p={p} views={views} index={slide} setIndex={setSlide} onClose={() => setZoom(false)} />}
      {modal === "call" && <VideoCallModal product={p} onClose={() => setModal(null)} />}
      {(modal === "inquiry" || modal === "sample") && <InquiryModal product={p} kind={modal} onClose={() => setModal(null)} />}
    </div>
  );
}
