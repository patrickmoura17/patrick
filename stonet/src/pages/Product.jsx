import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { categoryById, money, productById, products, supplierById, varietyById } from "../data.js";
import { landedCost, loadCosts, originById, portById, rankPorts, sharedContainers, stateById, usPorts, warehouseById } from "../logistics.js";
import { useStore } from "../store.jsx";
import StoneSwatch from "../components/StoneSwatch.jsx";
import ProductCard from "../components/ProductCard.jsx";
import InquiryModal from "../components/InquiryModal.jsx";
import VideoCallModal from "../components/VideoCallModal.jsx";
import CostBreakdown from "../components/CostBreakdown.jsx";
import { Flag, SectionTitle, StatePicker, Stars, VerifiedBadge } from "../components/Layout.jsx";
import NotFound from "./NotFound.jsx";
import AppProduct from "./AppProduct.jsx";
import { useIsPhone } from "../hooks.js";

// Remount per bundle so messages and choices don't carry over between pages
export default function ProductRoute() {
  const { id } = useParams();
  const phone = useIsPhone();
  if (phone && productById[id]) return <AppProduct key={id} p={productById[id]} />;
  return <Product key={id} id={id} />;
}

const n3 = (x) => x.toLocaleString("en-US", { minimumFractionDigits: 3, maximumFractionDigits: 3 });
const n2 = (x) => x.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export function Lightbox({ p, views, index, setIndex, onClose }) {
  useEffect(() => {
    const key = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") setIndex((index + 1) % views.length);
      if (e.key === "ArrowLeft") setIndex((index + views.length - 1) % views.length);
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [index, views.length, onClose, setIndex]);
  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label="Enlarged slab picture" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <button className="modal-close lb-close" onClick={onClose} aria-label="Close">×</button>
      <button className="lb-arrow prev" onClick={() => setIndex((index + views.length - 1) % views.length)} aria-label="Previous picture">‹</button>
      <div className="lb-image"><StoneSwatch key={index} varietyId={p.varietyId} seed={views[index].seed} finish={p.finish} rounded={false} /></div>
      <button className="lb-arrow next" onClick={() => setIndex((index + 1) % views.length)} aria-label="Next picture">›</button>
      <span className="lb-caption">{views[index].label} · {index + 1} / {views.length}</span>
    </div>
  );
}

function Product({ id }) {
  const p = productById[id];
  const [view, setView] = useState(0);
  const [page, setPage] = useState(0);
  const [zoom, setZoom] = useState(false);
  const [tab, setTab] = useState("slabs");
  const [mode, setMode] = useState("shared");
  const [portChoice, setPortChoice] = useState("");
  const [modal, setModal] = useState(null);
  const [msg, setMsg] = useState(null);
  const [copied, setCopied] = useState("");
  const mainRef = useRef(null);
  const store = useStore();
  const { isSaved, toggleSaved, prefs, container } = store;
  const nav = useNavigate();
  useEffect(() => { if (p) store.addViewed(p.id); }, [id]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!p) return <NotFound />;
  const sup = supplierById[p.supplierId];
  const v = varietyById[p.varietyId];
  const cat = categoryById[p.cat];
  const origin = originById[p.origin];
  const costs = loadCosts();
  const wh = p.warehouseId && warehouseById[p.warehouseId];
  const inContainer = container.items.includes(p.id);

  // One picture per slab, plus close-ups of the first slab
  const views = [
    ...p.slabList.map((s) => ({ seed: p.seed + s.no * 17, label: `Slab ${s.no}` })),
    { seed: p.seed + 900, label: "Close-up" },
    { seed: p.seed + 917, label: "Bundle edge" },
  ];
  const perPage = 12;
  const pages = Math.ceil(views.length / perPage);

  const items = mode === "own" ? Array(costs.containerBundles).fill(p).filter((_, i, a) => a.slice(0, i + 1).reduce((s, x) => s + x.weightLb, 0) <= costs.containerMaxLb) : [p];
  const ranked = wh ? null : rankPorts({ items, mode, stateId: prefs.stateId, costs });
  const portId = wh ? null : portChoice || ranked[0].port.id;
  const result = wh ? landedCost({ items: [p], mode: "warehouse", stateId: prefs.stateId, costs }) : ranked.find((r) => r.port.id === portId);
  const sailings = wh ? [] : sharedContainers().filter((s) => s.origin === p.origin);
  const related = products.filter((x) => x.id !== p.id && (x.varietyId === p.varietyId || x.cat === p.cat)).slice(0, 4);

  function add(m) {
    const why = store.addToContainer(p, m);
    if (why) setMsg({ bad: true, text: why });
    else {
      if (!wh) store.setContainer({ portId });
      setMsg({ text: wh ? "Added to your order." : "Added to your container." });
    }
  }

  function copyLink() {
    const url = window.location.href;
    const done = () => setCopied("Link copied");
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(url).then(done, () => setCopied(url));
    else setCopied(url);
  }

  // Saves the picture currently shown as an SVG file
  function download(name) {
    const svg = mainRef.current?.querySelector("svg");
    if (!svg) return;
    const s = svg.outerHTML;
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([s], { type: "image/svg+xml" }));
    a.download = name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  return (
    <div className="wrap">
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link to="/">Home</Link> › <Link to={`/search?cat=${p.cat}`}>{cat.name}</Link> › <span>{v.name} · bundle {p.bundle}</span>
      </nav>

      <div className="bundle-view">
        <div className="bv-gallery">
          <button className="bv-main" ref={mainRef} onClick={() => setZoom(true)} aria-label="Enlarge picture">
            <StoneSwatch key={view} varietyId={p.varietyId} seed={views[view].seed} finish={p.finish} rounded={false} />
            {p.salePct > 0 && <span className="ribbon ribbon-sale">−{p.salePct}%</span>}
          </button>
          <p className="bv-caption">Click on the picture above to enlarge</p>
          <div className="bv-thumbs-wrap">
            <button className="bv-arrow" onClick={() => setPage((page + pages - 1) % pages)} disabled={pages < 2} aria-label="Previous pictures">◁</button>
            <div className="bv-thumbs">
              {views.slice(page * perPage, page * perPage + perPage).map((t, k) => {
                const i = page * perPage + k;
                return (
                  <button key={i} className={`thumb ${view === i ? "active" : ""}`} onClick={() => setView(i)} aria-label={t.label} title={t.label}>
                    <StoneSwatch varietyId={p.varietyId} seed={t.seed} finish={p.finish} rounded={false} />
                  </button>
                );
              })}
            </div>
            <button className="bv-arrow" onClick={() => setPage((page + 1) % pages)} disabled={pages < 2} aria-label="Next pictures">▷</button>
          </div>
        </div>

        <div className="bv-info">
          <h1>{v.name}</h1>
          <p className="bv-product">Product: {cat.name}</p>
          <dl className="bv-facts">
            <div><dt>Quality:</dt><dd>{p.grade}</dd></div>
            <div><dt>Finish:</dt><dd>{p.finish}</dd></div>
            <div><dt>Thickness:</dt><dd>{p.thickness.replace(" ", "")}</dd></div>
            <div><dt>Block:</dt><dd>{p.block}</dd></div>
            <div><dt>Bundle:</dt><dd>{p.bundle}</dd></div>
            <div><dt>Location:</dt><dd>{wh ? `in stock · ${wh.city} warehouse` : `at origin · loads at ${origin.name}`}</dd></div>
            <div><dt>Slab Quantity:</dt><dd>{p.slabs}</dd></div>
            <div><dt>Average Size:</dt><dd>{n3(p.avgL)}" x {n3(p.avgH)}" = {n3((p.avgL * p.avgH) / 144)} sqft</dd></div>
            <div><dt>Country of Origin:</dt><dd>{p.country}</dd></div>
          </dl>
          <Flag flag={wh ? "🇺🇸" : sup.flag} label={`Stock in ${wh ? wh.name.split(" /")[0] : p.country}`} />

          <div className="bv-price">
            <span className="btn-dark bv-price-btn"><span aria-hidden="true">$</span> {money(p.perSqft, true)} / sqft</span>
            {p.wasPerSqft && <s>{money(p.wasPerSqft, true)}</s>}
            <span className="muted small">{wh ? "US warehouse price, duties paid" : `FOB ${origin.name}`} · bundle {money(p.priceTotal)}</span>
          </div>

          <div className="bv-actions">
            {inContainer ? (
              <Link to="/container" className="btn-red">In your container: view</Link>
            ) : wh ? (
              <button className="btn-red" onClick={() => add("warehouse")}>Add to order</button>
            ) : mode === "own" ? (
              <button className="btn-red" onClick={() => add("own")}>Add to my container</button>
            ) : (
              <button className="btn-red" onClick={() => add("shared")}>Reserve space on a shared container</button>
            )}
            <button className="btn" onClick={() => setModal("call")}>Schedule video call</button>
            <button className={`btn ${isSaved(p.id) ? "btn-saved" : ""}`} onClick={() => toggleSaved(p.id)}>{isSaved(p.id) ? "♥ Saved" : "♡ Save"}</button>
          </div>
          {msg && (
            <p className={msg.bad ? "warn" : "ok"} role="status">
              {msg.text} {!msg.bad && <button className="linklike" onClick={() => nav("/container")}>Go to container →</button>}
            </p>
          )}

          <p className="bv-links">
            <button className="linklike" onClick={copyLink}>Link Product</button> |{" "}
            <button className="linklike" onClick={() => download(`${v.name}-${p.bundle}-${views[view].label}.svg`.replace(/\s+/g, "-"))}>Download Image</button> |{" "}
            <button className="linklike" onClick={() => setModal("inquiry")}>Contact supplier</button>
            {p.samples && <> | <button className="linklike" onClick={() => setModal("sample")}>Request sample</button></>}
          </p>
          {copied && <p className="ok small" role="status">{copied}</p>}
        </div>
      </div>

      <section className="bv-tabs">
        <div className="bv-tablist" role="tablist">
          {[["slabs", "Slabs"], ["desc", "Descriptions"], ["video", "Video"]].map(([k, label]) => (
            <button key={k} role="tab" aria-selected={tab === k} className={tab === k ? "active" : ""} onClick={() => setTab(k)}>{label}</button>
          ))}
        </div>
        {tab === "slabs" && (
          <table className="slab-table">
            <thead><tr><th>#</th><th>L(")</th><th>H(")</th><th>T(sqft)</th></tr></thead>
            <tbody>
              {p.slabList.map((s) => (
                <tr key={s.no}><td>{s.no}</td><td>{n2(s.L)}</td><td>{n2(s.H)}</td><td>{n3(s.sqft)}</td></tr>
              ))}
            </tbody>
          </table>
        )}
        {tab === "desc" && (
          <div className="bv-desc">
            <p><b>{v.name}</b> is a {cat.name.toLowerCase()} from {p.country}. {cat.blurb}.</p>
            <p>This bundle has {p.slabs} slabs from block {p.block}, {p.finish.toLowerCase()} finish, {p.thickness} thick, about {p.weightLb.toLocaleString()} lb, packed on a fumigated wooden A-frame.</p>
            <p>Sold by <Link to={`/supplier/${sup.id}`}>{sup.name}</Link> ({sup.city}, {sup.country}) · {sup.type} since {sup.since} · {sup.verified ? "Verified · " : ""}rated {sup.rating.toFixed(1)}.</p>
            <ul className="ticks">
              <li>Payment held in Stonet escrow until you confirm delivery</li>
              <li>Every slab inspected and photographed at origin</li>
              <li>Container loading checked and sealed on video</li>
              <li>Wrong, broken or missing slabs replaced or refunded</li>
            </ul>
          </div>
        )}
        {tab === "video" && (
          <div className="bv-video">
            <p>See these exact slabs live before you buy. {sup.name} or a Stonet inspector walks through every slab, front and back, on a video call.</p>
            <button className="btn-dark" onClick={() => setModal("call")}>Schedule video call</button>
          </div>
        )}
        <div className="bv-tabs-foot">
          <span><b>Total Sqft:</b> {n3(p.sqftExact)}</span>
          <Link to="/search" className="btn-pill">⌂ Continue Shopping</Link>
        </div>
      </section>

      <section className="section ship-section">
        <SectionTitle>Ship it to you</SectionTitle>
        <div className="ship-grid">
          <div className="ship-calc card">
            <div className="ship-calc-head">
              <h2>Delivered price</h2>
              <StatePicker />
            </div>
            {wh ? (
              <p className="small">This bundle is already in the US, duties paid. It goes by truck with a forklift for unloading from {wh.city}; no warehouse needed on your side.</p>
            ) : (
              <>
                <div className="seg" role="tablist" aria-label="How to ship">
                  <button role="tab" aria-selected={mode === "shared"} className={mode === "shared" ? "active" : ""} onClick={() => setMode("shared")}>Shared container<small>1 bundle, ship when full</small></button>
                  <button role="tab" aria-selected={mode === "own"} className={mode === "own" ? "active" : ""} onClick={() => setMode("own")}>Your own container<small>up to {costs.containerBundles} bundles</small></button>
                </div>
                <label className="port-pick">US port of entry
                  <select value={portId} onChange={(e) => setPortChoice(e.target.value)}>
                    {usPorts.map((x) => {
                      const r = ranked.find((y) => y.port.id === x.id);
                      return <option key={x.id} value={x.id}>{x.name} · {money(r.perSqft, true)}/sq ft{r === ranked[0] ? " (cheapest)" : ""}</option>;
                    })}
                  </select>
                </label>
                {mode === "own" && <p className="muted small">Shown for a container filled with {items.length} bundles like this one ({items.reduce((s, x) => s + x.weightLb, 0).toLocaleString()} lb). Mix any bundles that load at {origin.name}.</p>}
              </>
            )}
            <CostBreakdown result={result} title={`To ${stateById[prefs.stateId].name}${portId ? ` via ${portById[portId].name}` : ""}`} />
          </div>

          <div>
            {!wh && sailings.length > 0 && (
              <div className="sailings card">
                <h3>Shared containers from {origin.name}</h3>
                <ul>
                  {sailings.slice(0, 4).map((s) => {
                    const taken = s.filled + (store.sharedTaken[s.id] || 0);
                    return (
                      <li key={s.id}>
                        <b>→ {portById[s.port].name}</b>
                        <span>Departs {s.depart} · book by {s.cutoff}</span>
                        <span className="fill"><i style={{ width: `${(taken / costs.containerBundles) * 100}%` }} /></span>
                        <span>{costs.containerBundles - taken} of {costs.containerBundles} free</span>
                      </li>
                    );
                  })}
                </ul>
                <Link to={`/shared?origin=${p.origin}`}>All shared containers →</Link>
              </div>
            )}
            <aside className="card sup-box">
              <Link to={`/supplier/${sup.id}`} className="sup-box-name">{sup.name}</Link>
              <span className="muted small">{sup.flag} {sup.city}, {sup.country}</span>
              <div className="row gap-sm">{sup.verified && <VerifiedBadge />}<Stars value={sup.rating} /></div>
              <dl>
                <dt>Business type</dt><dd>{sup.type}</dd>
                <dt>Loads at</dt><dd>{originById[sup.originPort].name}</dd>
                <dt>Ready to load</dt><dd>{wh ? "1–3 days" : `${p.leadDays} days`}</dd>
                <dt>Response time</dt><dd>≤ {sup.responseHours} h</dd>
              </dl>
              <Link to={`/supplier/${sup.id}`} className="btn btn-block">Visit supplier</Link>
            </aside>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section">
          <SectionTitle>Similar bundles</SectionTitle>
          <div className="product-grid">{related.map((x) => <ProductCard key={x.id} p={x} />)}</div>
        </section>
      )}

      {zoom && <Lightbox p={p} views={views} index={view} setIndex={setView} onClose={() => setZoom(false)} />}
      {modal === "call" && <VideoCallModal product={p} onClose={() => setModal(null)} />}
      {(modal === "inquiry" || modal === "sample") && <InquiryModal product={p} kind={modal} onClose={() => setModal(null)} />}
    </div>
  );
}
