import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { categoryById, money, products, supplierById, varieties, varietyById } from "../data.js";
import { deliveredEstimate, loadCosts, originById, originPorts, stateById, warehouseById, warehouses } from "../logistics.js";
import { useStore } from "../store.jsx";
import { SectionTitle } from "../components/Layout.jsx";

const tabs = [
  ["dashboard", "Dashboard"],
  ["listings", "My bundles"],
  ["add", "List a bundle"],
  ["orders", "Orders & payouts"],
  ["consign", "US warehouses"],
  ["calls", "Video calls"],
  ["plan", "Plan"],
];

export default function Seller() {
  const store = useStore();
  const { user } = store;
  const [params, setParams] = useSearchParams();
  const tab = params.get("tab") || "dashboard";

  if (!user || user.role !== "seller") {
    return (
      <div className="wrap narrow">
        <SectionTitle as="h1">Sell on Stonet</SectionTitle>
        <p className="lead">List bundles at your FOB price, or consign them to our US warehouses. Stonet handles the buyer, the freight, US customs and delivery, and pays you once the buyer confirms.</p>
        <ul className="ticks">
          <li>Sell to importers, distributors and fabricators in all 50 states</li>
          <li>FOB contract with Stonet: you deliver to your port, we do the rest</li>
          <li>Free plan or a yearly subscription with lower commission and warehouse space</li>
          <li>Payouts by wire, or Visa B2B Connect (planned)</li>
        </ul>
        <div className="row gap">
          <Link to="/login?role=seller&next=/seller" className="btn-red btn-lg">Sign in as a seller</Link>
          <Link to="/pricing" className="btn btn-lg">Plans & fees</Link>
        </div>
      </div>
    );
  }

  const costs = loadCosts();
  const sup = user.supplierId ? supplierById[user.supplierId] : null;
  const plan = costs.sellerPlans[store.sellerPlan];
  const live = sup ? products.filter((p) => p.supplierId === sup.id) : [];
  const mine = store.listings;
  const go = (t) => setParams({ tab: t });

  // Sample sales history for the demo account, plus any orders placed in this browser
  const sales = [
    ...store.orders.flatMap((o) => o.items.map((pid) => ({ o, p: products.find((x) => x.id === pid) })).filter((x) => x.p && sup && x.p.supplierId === sup.id).map(({ o, p }) => ({ id: o.id, p, date: o.createdAt.slice(0, 10), status: o.step >= 9 ? "Paid out" : "In escrow" }))),
    ...live.slice(0, 4).map((p, i) => ({ id: `ORD-DEMO${i + 1}`, p, date: `2026-${String(8 + i).padStart(2, "0")}-1${i}`, status: i < 3 ? "Paid out" : "In escrow" })),
  ];
  const calls = store.calls.filter((c) => !sup || c.supplierId === sup.id);

  return (
    <div className="wrap">
      <SectionTitle as="h1">Seller portal · {sup ? sup.name : user.company}</SectionTitle>
      <div className="tabs" role="tablist">
        {tabs.map(([id, label]) => (
          <button key={id} role="tab" aria-selected={tab === id} className={tab === id ? "active" : ""} onClick={() => go(id)}>{label}</button>
        ))}
      </div>

      {tab === "dashboard" && (
        <>
          <div className="stat-grid">
            <div className="card stat"><span>Live bundles</span><b>{live.length + mine.filter((l) => l.status === "Live").length}</b></div>
            <div className="card stat"><span>Awaiting inspection</span><b>{mine.length}</b></div>
            <div className="card stat"><span>In US warehouses</span><b>{live.filter((p) => p.warehouseId).length}</b></div>
            <div className="card stat"><span>Plan · commission</span><b>{plan.name} · {plan.commissionPct}%</b></div>
          </div>
          <div className="card">
            <h2>Next steps</h2>
            <ul className="ticks">
              <li><button className="linklike" onClick={() => go("add")}>List a bundle</button> with photos of every slab, block and bundle numbers</li>
              <li><button className="linklike" onClick={() => go("consign")}>Consign bundles</button> to a US warehouse to sell faster</li>
              <li>Answer <button className="linklike" onClick={() => go("calls")}>video call requests</button> within 24 hours</li>
            </ul>
          </div>
        </>
      )}

      {tab === "listings" && (
        <table className="data-table">
          <thead><tr><th>Bundle</th><th>Stone</th><th>Slabs · sq ft</th><th>Price</th><th>Where</th><th>Status</th><th /></tr></thead>
          <tbody>
            {mine.map((l) => (
              <tr key={l.id}>
                <td>{l.bundle}</td><td>{varietyById[l.varietyId].name} {l.finish} {l.thickness}</td><td>{l.slabs} · {l.sqft}</td>
                <td>{money(l.perSqft, true)}/sq ft {l.incoterm}</td>
                <td>{l.warehouseId ? warehouseById[l.warehouseId].name : originById[l.origin].name}</td>
                <td><span className="badge">{l.status}</span></td>
                <td><button className="linklike" onClick={() => store.removeListing(l.id)}>Remove</button></td>
              </tr>
            ))}
            {live.map((p) => (
              <tr key={p.id}>
                <td><Link to={`/product/${p.id}`}>{p.bundle}</Link></td><td>{varietyById[p.varietyId].name} {p.finish} {p.thickness}</td><td>{p.slabs} · {p.sqft}</td>
                <td>{money(p.perSqft, true)}/sq ft {p.incoterm}</td>
                <td>{p.warehouseId ? warehouseById[p.warehouseId].name : originById[p.origin].name}</td>
                <td><span className="badge badge-verified">Live</span></td><td />
              </tr>
            ))}
            {!mine.length && !live.length && <tr><td colSpan={7}>No bundles yet. <button className="linklike" onClick={() => go("add")}>List your first bundle</button></td></tr>}
          </tbody>
        </table>
      )}

      {tab === "add" && <AddBundle sup={sup} plan={plan} onDone={() => go("listings")} />}

      {tab === "orders" && (
        <>
          <table className="data-table">
            <thead><tr><th>Order</th><th>Date</th><th>Bundle</th><th>Sale</th><th>Commission ({plan.commissionPct}%)</th><th>Your payout</th><th>Status</th></tr></thead>
            <tbody>
              {sales.map((s, i) => (
                <tr key={s.id + i}>
                  <td>{s.id}</td><td>{s.date}</td><td>{s.p.bundle} · {varietyById[s.p.varietyId].name}</td>
                  <td>{money(s.p.priceTotal)}</td><td>−{money((s.p.priceTotal * plan.commissionPct) / 100)}</td>
                  <td><b>{money(s.p.priceTotal * (1 - plan.commissionPct / 100))}</b></td><td>{s.status}</td>
                </tr>
              ))}
              {!sales.length && <tr><td colSpan={7}>No sales yet.</td></tr>}
            </tbody>
          </table>
          <div className="card">
            <h2>Payout method</h2>
            <p className="small">Stonet pays the FOB price, less commission, once the buyer confirms delivery. Payment terms with the supplier are set in the FOB contract.</p>
            <div className="opt-row">
              <button className="opt active">Wire transfer (SWIFT)</button>
              <button className="opt" disabled title="Planned">Visa B2B Connect · planned</button>
            </div>
          </div>
        </>
      )}

      {tab === "consign" && <Consign plan={plan} />}

      {tab === "calls" && (
        <table className="data-table">
          <thead><tr><th>When</th><th>Bundle</th><th>Buyer</th><th>App</th><th>Status</th><th /></tr></thead>
          <tbody>
            {calls.map((c) => {
              const p = products.find((x) => x.id === c.productId);
              return (
                <tr key={c.id}>
                  <td>{c.date} {c.time} <span className="muted small">{c.tz}</span></td>
                  <td>{p ? `${p.bundle} · ${varietyById[p.varietyId].name}` : c.productId}</td>
                  <td>{c.name}<br /><span className="muted small">{c.email}</span></td>
                  <td>{c.app}{c.with === "inspector" && " · with Stonet inspector"}</td>
                  <td><span className="badge">{c.status}</span></td>
                  <td>
                    {c.status === "Requested" && (
                      <>
                        <button className="linklike" onClick={() => store.setCallStatus(c.id, "Confirmed")}>Confirm</button>{" · "}
                        <button className="linklike" onClick={() => store.setCallStatus(c.id, "Declined")}>Decline</button>
                      </>
                    )}
                  </td>
                </tr>
              );
            })}
            {!calls.length && <tr><td colSpan={6}>No video call requests yet. Buyers book them from your bundle pages.</td></tr>}
          </tbody>
        </table>
      )}

      {tab === "plan" && (
        <div className="plan-grid">
          {Object.entries(costs.sellerPlans).map(([id, p]) => (
            <div key={id} className={`card plan ${store.sellerPlan === id ? "featured" : ""}`}>
              <h3>{p.name}</h3>
              <b className="big">{p.priceYear ? money(p.priceYear) : "$0"}<small>{p.priceYear ? "/year" : ""}</small></b>
              <ul>
                <li><b>{p.commissionPct}%</b> commission per sale</li>
                <li>{p.warehouseBundles ? `${p.warehouseBundles} warehouse bundle spaces included` : "Warehouse space pay-as-you-go"}</li>
                <li>{p.placement} placement</li>
              </ul>
              {store.sellerPlan === id ? <span className="badge badge-verified">Current plan</span> : <button className="btn-dark" onClick={() => store.setSellerPlan(id)}>Switch to {p.name}</button>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function AddBundle({ sup, plan, onDone }) {
  const store = useStore();
  const own = sup ? varieties.filter((v) => sup.varieties.includes(v.id)) : varieties;
  const [f, setF] = useState({
    varietyId: own[0].id, finish: "Polished", thickness: "3 cm", slabs: 7, w: 120, h: 72, block: "", bundle: "", grade: "First choice",
    perSqft: 10, incoterm: "FOB", origin: sup?.originPort || "VIX", warehouseId: "WH-HOU", photos: 0,
  });
  const set = (k, num) => (e) => setF({ ...f, [k]: num ? Number(e.target.value) : e.target.value });
  const sqft = Math.round(((f.w * f.h) / 144) * f.slabs);
  const weightLb = sqft * (f.thickness === "3 cm" ? 18 : 12);
  const priceTotal = Math.round(sqft * f.perSqft);
  const consigned = f.incoterm === "CFR";
  const preview = { ...f, sqft, weightLb, priceTotal, cfr: consigned, warehouseId: consigned ? f.warehouseId : null, country: sup?.country || originById[f.origin].country };
  const est = deliveredEstimate(preview, store.prefs.stateId);

  function submit(e) {
    e.preventDefault();
    store.addListing({ ...preview, cat: varietyById[f.varietyId].cat, slabSize: `${f.w}" × ${f.h}"` });
    onDone();
  }

  return (
    <form className="card add-bundle" onSubmit={submit}>
      <h2>List a bundle</h2>
      <div className="grid-3">
        <label>Stone<select value={f.varietyId} onChange={set("varietyId")}>{own.map((v) => <option key={v.id} value={v.id}>{v.name} ({categoryById[v.cat].name})</option>)}</select></label>
        <label>Finish<input value={f.finish} onChange={set("finish")} required /></label>
        <label>Thickness<select value={f.thickness} onChange={set("thickness")}><option>2 cm</option><option>3 cm</option></select></label>
        <label>Block no.<input value={f.block} onChange={set("block")} required /></label>
        <label>Bundle no.<input value={f.bundle} onChange={set("bundle")} required /></label>
        <label>Grade<select value={f.grade} onChange={set("grade")}>{["Premium", "First choice", "Standard", "Commercial"].map((g) => <option key={g}>{g}</option>)}</select></label>
        <label>Slabs in bundle<input type="number" min={1} max={20} value={f.slabs} onChange={set("slabs", true)} required /></label>
        <label>Slab width (in)<input type="number" min={40} max={140} value={f.w} onChange={set("w", true)} required /></label>
        <label>Slab height (in)<input type="number" min={30} max={90} value={f.h} onChange={set("h", true)} required /></label>
      </div>
      <fieldset className="pay">
        <legend>How you sell it</legend>
        <label><input type="radio" checked={!consigned} onChange={() => setF({ ...f, incoterm: "FOB" })} /><span><b>FOB your port</b><small>Stonet contracts FOB with you and books the freight</small></span></label>
        <label><input type="radio" checked={consigned} onChange={() => setF({ ...f, incoterm: "CFR" })} /><span><b>Consign to a US warehouse (CFR)</b><small>You pay freight to the US; the bundle sells from stock</small></span></label>
      </fieldset>
      <div className="grid-3">
        {consigned ? (
          <label>Warehouse<select value={f.warehouseId} onChange={set("warehouseId")}>{warehouses.map((w) => <option key={w.id} value={w.id}>{w.name}</option>)}</select></label>
        ) : (
          <label>Loading port<select value={f.origin} onChange={set("origin")}>{originPorts.map((o) => <option key={o.id} value={o.id}>{o.name}, {o.country}</option>)}</select></label>
        )}
        <label>{consigned ? "US warehouse price" : "FOB price"} per sq ft (USD)<input type="number" min={1} step={0.05} value={f.perSqft} onChange={set("perSqft", true)} required /></label>
        <label>Slab photos<input type="file" accept="image/*" multiple onChange={(e) => setF({ ...f, photos: e.target.files.length })} /></label>
      </div>
      <div className="seller-preview">
        <div><span>Bundle</span><b>{sqft} sq ft · {weightLb.toLocaleString()} lb</b></div>
        <div><span>Bundle price</span><b>{money(priceTotal)}</b></div>
        <div><span>Commission ({plan.commissionPct}%)</span><b>−{money((priceTotal * plan.commissionPct) / 100)}</b></div>
        <div><span>You receive</span><b>{money(priceTotal * (1 - plan.commissionPct / 100))}</b></div>
        <div><span>Buyer in {stateById[store.prefs.stateId].name} pays ≈</span><b>{money(est.perSqft, true)}/sq ft delivered</b></div>
      </div>
      <button className="btn-red btn-lg">Submit for inspection</button>
      <p className="muted small">A Stonet inspector checks and photographs the slabs before the listing goes live.</p>
    </form>
  );
}

function Consign({ plan }) {
  const store = useStore();
  const [f, setF] = useState({ warehouseId: "WH-NJ", bundles: 6, ship: "" });
  const used = store.consignments.reduce((s, c) => s + c.bundles, 0);
  const included = Math.max(0, plan.warehouseBundles - used);
  const extra = Math.max(0, f.bundles - included);
  return (
    <div className="container-layout">
      <form className="card" onSubmit={(e) => { e.preventDefault(); store.addConsignment(f); }}>
        <h2>Send bundles to a US warehouse</h2>
        <p className="small">Ship CFR to the warehouse's port. Stonet clears customs, stores the bundles and sells them as US stock with fast truck delivery.</p>
        <div className="grid-3">
          <label>Warehouse<select value={f.warehouseId} onChange={(e) => setF({ ...f, warehouseId: e.target.value })}>{warehouses.map((w) => <option key={w.id} value={w.id}>{w.name} · {w.city}</option>)}</select></label>
          <label>Bundles<input type="number" min={1} max={30} value={f.bundles} onChange={(e) => setF({ ...f, bundles: Number(e.target.value) })} /></label>
          <label>Planned shipping date<input type="date" value={f.ship} onChange={(e) => setF({ ...f, ship: e.target.value })} required /></label>
        </div>
        <p className="small">Your {plan.name} plan includes <b>{plan.warehouseBundles}</b> bundle spaces ({included} left). {extra > 0 && <>Extra spaces: {extra} × $45/month (placeholder).</>}</p>
        <button className="btn-red">Request warehouse space</button>
      </form>
      <div className="card">
        <h2>Requests</h2>
        {store.consignments.length ? (
          <ul className="plain-list">
            {store.consignments.map((c) => <li key={c.id}><b>{c.id}</b> · {c.bundles} bundles → {warehouseById[c.warehouseId].name} · ships {c.ship} · <span className="badge">{c.status}</span></li>)}
          </ul>
        ) : <p className="muted small">No requests yet.</p>}
      </div>
    </div>
  );
}
