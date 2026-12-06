import { useState } from "react";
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

// Remount per bundle so messages and choices don't carry over between pages
export default function ProductRoute() {
  const { id } = useParams();
  return <Product key={id} id={id} />;
}

function Product({ id }) {
  const p = productById[id];
  const [view, setView] = useState(0);
  const [mode, setMode] = useState("shared");
  const [portChoice, setPortChoice] = useState("");
  const [modal, setModal] = useState(null);
  const [msg, setMsg] = useState(null);
  const store = useStore();
  const { isSaved, toggleSaved, prefs, container } = store;
  const nav = useNavigate();

  if (!p) return <NotFound />;
  const sup = supplierById[p.supplierId];
  const v = varietyById[p.varietyId];
  const origin = originById[p.origin];
  const costs = loadCosts();
  const wh = p.warehouseId && warehouseById[p.warehouseId];
  const inContainer = container.items.includes(p.id);

  // Own container: estimate with this bundle repeated to fill it, shown per sq ft
  const items = mode === "own" ? Array(costs.containerBundles).fill(p).filter((_, i, a) => a.slice(0, i + 1).reduce((s, x) => s + x.weightLb, 0) <= costs.containerMaxLb) : [p];
  const ranked = wh ? null : rankPorts({ items, mode, stateId: prefs.stateId, costs });
  const portId = wh ? null : portChoice || ranked[0].port.id;
  const result = wh ? landedCost({ items: [p], mode: "warehouse", stateId: prefs.stateId, costs }) : ranked.find((r) => r.port.id === portId);
  const sailings = wh ? [] : sharedContainers().filter((s) => s.origin === p.origin);

  const related = products.filter((x) => x.id !== p.id && (x.varietyId === p.varietyId || x.cat === p.cat)).slice(0, 4);
  const fromSupplier = products.filter((x) => x.supplierId === sup.id && x.id !== p.id).slice(0, 4);

  function add(m) {
    const why = store.addToContainer(p, m);
    if (why) setMsg({ bad: true, text: why });
    else {
      if (!wh) store.setContainer({ portId });
      setMsg({ text: "Added to your container." });
    }
  }

  return (
    <div className="wrap">
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link to="/">Home</Link> › <Link to={`/search?cat=${p.cat}`}>{categoryById[p.cat].name}</Link> › <span>{v.name} · bundle {p.bundle}</span>
      </nav>

      <div className="pdp">
        <div className="gallery">
          <div className="gallery-main">
            <StoneSwatch key={view} varietyId={p.varietyId} seed={p.seed + view * 17} finish={p.finish} />
          </div>
          <div className="thumbs">
            {[0, 1, 2, 3].map((i) => (
              <button key={i} className={`thumb ${view === i ? "active" : ""}`} onClick={() => setView(i)} aria-label={`Slab ${i + 1}`}>
                <StoneSwatch varietyId={p.varietyId} seed={p.seed + i * 17} finish={p.finish} />
              </button>
            ))}
          </div>
          <p className="muted small">Illustration of the stone's typical colour and veining. Book a video call to see the real slabs in this bundle before you pay.</p>
          <div className="guarantee">
            <h3>Every Stonet order includes</h3>
            <ul>
              <li><b>Escrow.</b> Your payment is held by Stonet and released to the seller only after delivery.</li>
              <li><b>Slab inspection.</b> A Stonet inspector photographs and measures every slab at origin.</li>
              <li><b>Loading inspection.</b> The container is checked and sealed on video before it sails.</li>
              <li><b>Delivery guarantee.</b> Wrong, broken or missing slabs are replaced or refunded.</li>
            </ul>
          </div>
        </div>

        <div className="pdp-info">
          <h1>{p.title}</h1>
          <div className="row gap-sm muted small wrap-row">
            <Stars value={p.rating} /> · {p.sold} bundles sold · <Flag flag={wh ? "🇺🇸" : sup.flag} label={wh ? `In ${wh.city} warehouse` : `Loads at ${origin.name}, ${origin.country}`} />
            {p.salePct > 0 && <span className="badge badge-sale">On sale −{p.salePct}%</span>}
            {p.isNew && <span className="badge badge-new">New arrival</span>}
          </div>
          <ul className="inv-facts">
            <li><span>Block</span><b>{p.block}</b></li>
            <li><span>Bundle</span><b>{p.bundle}</b></li>
            <li><span>Slabs</span><b>{p.slabs}</b></li>
            <li><span>Grade</span><b>{p.grade}</b></li>
            <li><span>Slab size</span><b>{p.slabSize}</b></li>
            <li><span>Thickness</span><b>{p.thickness}</b></li>
            <li><span>Bundle area</span><b>{p.sqft} sq ft</b></li>
            <li><span>Weight</span><b>{p.weightLb.toLocaleString()} lb</b></li>
          </ul>

          <div className="price-box">
            <div>
              <span className="incoterm">{wh ? "US warehouse price" : `FOB ${origin.name}`}</span>
              <b className="big">{money(p.perSqft, true)}<small>/sq ft</small></b>
              {p.wasPerSqft && <s>{money(p.wasPerSqft, true)}</s>}
            </div>
            <div className="price-box-total">
              <span>Whole bundle ({p.sqft} sq ft)</span>
              <b>{money(p.priceTotal)}</b>
              <span className="muted small">Sold by the bundle only</span>
            </div>
          </div>

          <div className="ship-calc card">
            <div className="ship-calc-head">
              <h2>Ship it to you</h2>
              <StatePicker />
            </div>
            {wh ? (
              <p className="small">This bundle is already in the US, duties paid. It goes by truck with a forklift for unloading from {wh.city}, no warehouse needed on your side.</p>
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

          <div className="row gap wrap-row">
            {inContainer ? (
              <Link to="/container" className="btn-red btn-lg">In your container: view</Link>
            ) : wh ? (
              <button className="btn-red btn-lg" onClick={() => add("warehouse")}>Add to order</button>
            ) : mode === "own" ? (
              <button className="btn-red btn-lg" onClick={() => add("own")}>Add to my container</button>
            ) : (
              <button className="btn-red btn-lg" onClick={() => { add("shared"); }}>Reserve space on a shared container</button>
            )}
            <button className="btn-dark btn-lg" onClick={() => setModal("call")}>Schedule video call</button>
          </div>
          {msg && (
            <p className={msg.bad ? "warn" : "ok"} role="status">
              {msg.text} {!msg.bad && <button className="linklike" onClick={() => nav("/container")}>Go to container →</button>}
            </p>
          )}
          <div className="row gap wrap-row">
            <button className="btn" onClick={() => setModal("inquiry")}>Contact supplier</button>
            {p.samples && <button className="btn" onClick={() => setModal("sample")}>Request sample</button>}
            <button className={`btn ${isSaved(p.id) ? "btn-saved" : ""}`} onClick={() => toggleSaved(p.id)}>{isSaved(p.id) ? "♥ Saved" : "♡ Save"}</button>
          </div>

          {!wh && sailings.length > 0 && (
            <div className="sailings">
              <h3>Shared containers from {origin.name}</h3>
              <ul>
                {sailings.slice(0, 4).map((s) => {
                  const taken = s.filled + (store.sharedTaken[s.id] || 0);
                  return (
                    <li key={s.id}>
                      <b>→ {portById[s.port].name}</b>
                      <span>Departs {s.depart} · book by {s.cutoff}</span>
                      <span className="fill"><i style={{ width: `${(taken / costs.containerBundles) * 100}%` }} /></span>
                      <span>{costs.containerBundles - taken} of {costs.containerBundles} slots free</span>
                    </li>
                  );
                })}
              </ul>
              <Link to={`/shared?origin=${p.origin}`}>All shared containers →</Link>
            </div>
          )}

          <ul className="facts">
            <li><span>Ready to load</span>{wh ? "Ships from warehouse in 1–3 days" : `${p.leadDays} days`}</li>
            <li><span>Terms</span>{wh ? "Consigned stock, duties paid (CFR into US)" : "FOB: Stonet contracts with the supplier and books the freight"}</li>
            <li><span>Packing</span>Fumigated wooden A-frame bundle</li>
            <li><span>Samples</span>{p.samples ? "Available (buyer pays courier)" : "Not offered"}</li>
          </ul>
        </div>

        <aside className="card sup-box">
          <Link to={`/supplier/${sup.id}`} className="sup-box-name">{sup.name}</Link>
          <span className="muted small">{sup.flag} {sup.city}, {sup.country}</span>
          <div className="row gap-sm">{sup.verified && <VerifiedBadge />}<Stars value={sup.rating} /></div>
          <dl>
            <dt>Business type</dt><dd>{sup.type}</dd>
            <dt>Loads at</dt><dd>{originById[sup.originPort].name}</dd>
            <dt>In business since</dt><dd>{sup.since}</dd>
            <dt>Response time</dt><dd>≤ {sup.responseHours} h</dd>
          </dl>
          <div className="certs">{sup.certs.map((c) => <span key={c} className="chip">{c}</span>)}</div>
          <Link to={`/supplier/${sup.id}`} className="btn btn-block">Visit supplier</Link>
        </aside>
      </div>

      <section className="section">
        <SectionTitle>Specifications</SectionTitle>
        <table className="specs">
          <tbody>
            <tr><th>Stone</th><td>{v.name}</td><th>Category</th><td>{categoryById[p.cat].name}</td></tr>
            <tr><th>Country of origin</th><td>{p.country}</td><th>Loading port</th><td>{origin.name}</td></tr>
            <tr><th>Finish</th><td>{p.finish}</td><th>Thickness</th><td>{p.thickness}</td></tr>
            <tr><th>Slabs × size</th><td>{p.slabs} × {p.slabSize}</td><th>Selling unit</th><td>1 bundle ({p.sqft} sq ft)</td></tr>
          </tbody>
        </table>
      </section>

      {fromSupplier.length > 0 && (
        <section className="section">
          <SectionTitle>More from {sup.name}</SectionTitle>
          <div className="product-grid">{fromSupplier.map((x) => <ProductCard key={x.id} p={x} />)}</div>
        </section>
      )}

      {related.length > 0 && (
        <section className="section">
          <SectionTitle>Similar bundles</SectionTitle>
          <div className="product-grid">{related.map((x) => <ProductCard key={x.id} p={x} />)}</div>
        </section>
      )}

      {modal === "call" && <VideoCallModal product={p} onClose={() => setModal(null)} />}
      {(modal === "inquiry" || modal === "sample") && <InquiryModal product={p} kind={modal} onClose={() => setModal(null)} />}
    </div>
  );
}
