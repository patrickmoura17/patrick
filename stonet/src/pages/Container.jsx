import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { money, supplierById, varietyById } from "../data.js";
import { landedCost, loadCosts, originById, portById, rankPorts, sharedContainers, stateById, usPorts, warehouseById } from "../logistics.js";
import { useStore } from "../store.jsx";
import StoneSwatch from "../components/StoneSwatch.jsx";
import CostBreakdown from "../components/CostBreakdown.jsx";
import { SectionTitle, StatePicker } from "../components/Layout.jsx";

const payMethods = [
  { id: "ach", name: "ACH bank transfer", note: "US bank account · no card fee" },
  { id: "wire", name: "Wire transfer (T/T)", note: "Domestic or international wire" },
  { id: "card", name: "Business credit card", note: "Card processing fee may apply" },
  { id: "visa-b2b", name: "Visa B2B Connect", note: "Bank-to-bank B2B payment (integration planned)" },
];

export default function Container() {
  const store = useStore();
  const { container, containerItems: items, prefs, user } = store;
  const costs = loadCosts();
  const nav = useNavigate();
  const [pay, setPay] = useState("ach");
  const [addr, setAddr] = useState({ street: "", city: "", zip: "", phone: "" });
  const [agree, setAgree] = useState(false);

  if (!items.length) {
    return (
      <div className="wrap narrow">
        <SectionTitle as="h1">Your container is empty</SectionTitle>
        <div className="options-2">
          <div className="card option-card">
            <span className="option-num">Option 1</span>
            <h2>Build your own container</h2>
            <p>Pick up to {costs.containerBundles} bundles that load at the same port. You choose the US port and we truck it to your door with a forklift.</p>
            <Link to="/search?stock=origin" className="btn-dark">Browse overseas bundles</Link>
          </div>
          <div className="card option-card">
            <span className="option-num">Option 2</span>
            <h2>Share a container</h2>
            <p>Buy just one or two bundles and secure your space on a scheduled shared container. It sails once it's full.</p>
            <Link to="/shared" className="btn-dark">See shared containers</Link>
          </div>
          <div className="card option-card">
            <span className="option-num">Fastest</span>
            <h2>US warehouse stock</h2>
            <p>Bundles already cleared and waiting in New York, Houston, Kansas City or San Francisco. Delivered in days.</p>
            <Link to="/search?stock=us" className="btn-dark">Browse US stock</Link>
          </div>
        </div>
      </div>
    );
  }

  const mode = container.mode;
  const wh = mode === "warehouse" && warehouseById[items[0].warehouseId];
  const origin = !wh && originById[items[0].origin];
  const weight = items.reduce((s, x) => s + x.weightLb, 0);
  const sailings = wh ? [] : sharedContainers().filter((s) => s.origin === items[0].origin);
  const free = (s) => costs.containerBundles - s.filled - (store.sharedTaken[s.id] || 0);
  const sailing = mode === "shared" ? sailings.find((s) => s.id === container.sharedId) || sailings.find((s) => free(s) >= items.length) : null;
  const ranked = !wh && mode === "own" ? rankPorts({ items, mode, stateId: prefs.stateId, costs }) : null;
  const portId = wh ? null : mode === "shared" ? sailing?.port : container.portId && portById[container.portId] ? container.portId : ranked[0].port.id;
  const result = wh
    ? landedCost({ items, mode: "warehouse", stateId: prefs.stateId, costs })
    : portId && landedCost({ items, mode, portId, stateId: prefs.stateId, costs });
  const deposit = mode === "shared" ? Math.round((result?.total || 0) * costs.sharedDepositPct / 100) : 0;
  const tooMany = mode === "shared" && sailing && free(sailing) < items.length;

  function checkout(e) {
    e.preventDefault();
    const o = store.placeOrder({
      mode, portId, stateId: prefs.stateId, sharedId: sailing?.id || null, warehouseId: wh?.id || null, origin: origin?.id || null,
      total: result.total, goods: result.goods, sqft: result.sqft, perSqft: result.perSqft, days: result.days, lines: result.lines,
      payment: pay, deposit, dueNow: mode === "shared" ? deposit : result.total, address: addr, buyer: user,
    });
    nav(`/account?tab=orders&placed=${o.id}`);
  }

  return (
    <div className="wrap">
      <SectionTitle as="h1">{wh ? "Your US warehouse order" : mode === "shared" ? "Your space on a shared container" : "Your container"}</SectionTitle>

      {!wh && (
        <div className="seg seg-wide" role="tablist" aria-label="Container type">
          <button role="tab" aria-selected={mode === "own"} className={mode === "own" ? "active" : ""} onClick={() => store.setContainer({ mode: "own" })}>
            Option 1 · Build your own container<small>Ships when you're ready · you pick the port</small>
          </button>
          <button role="tab" aria-selected={mode === "shared"} className={mode === "shared" ? "active" : ""} onClick={() => store.setContainer({ mode: "shared" })}>
            Option 2 · Join a shared container<small>Pay {costs.sharedDepositPct}% to hold your space · sails when full</small>
          </button>
        </div>
      )}

      <div className="container-layout">
        <div>
          {!wh && (
            <div className="capacity card">
              <div>
                <span>Bundles</span>
                <span className="fill"><i style={{ width: `${(items.length / costs.containerBundles) * 100}%` }} /></span>
                <b>{items.length} / {costs.containerBundles}</b>
              </div>
              <div>
                <span>Weight</span>
                <span className="fill"><i style={{ width: `${Math.min(100, (weight / costs.containerMaxLb) * 100)}%` }} /></span>
                <b>{weight.toLocaleString()} / {costs.containerMaxLb.toLocaleString()} lb</b>
              </div>
              {mode === "own" && items.length < costs.containerBundles && weight < costs.containerMaxLb * 0.8 && (
                <p className="small hint">You pay for the whole container, so the cost per sq ft drops as you fill it. Add more bundles, or switch to a shared container to pay only for your space.</p>
              )}
              <p className="muted small">Loads at {origin.name}, {origin.country}. Bundles from different suppliers can share it if they load at the same port; Stonet consolidates them.</p>
            </div>
          )}

          <ul className="bundle-list">
            {items.map((p) => (
              <li key={p.id} className="card">
                <StoneSwatch varietyId={p.varietyId} seed={p.seed} finish={p.finish} />
                <div>
                  <Link to={`/product/${p.id}`}><b>{varietyById[p.varietyId].name}</b> · {p.finish} {p.thickness}</Link>
                  <span className="muted small">Bundle {p.bundle} · {p.slabs} slabs · {p.sqft} sq ft · {p.weightLb.toLocaleString()} lb · {supplierById[p.supplierId].name}</span>
                </div>
                <div className="bundle-price">
                  <b>{money(p.priceTotal)}</b>
                  <span className="muted small">{money(p.perSqft, true)}/sq ft {p.incoterm}</span>
                </div>
                <button className="linklike" onClick={() => store.removeFromContainer(p.id)} aria-label={`Remove bundle ${p.bundle}`}>Remove</button>
              </li>
            ))}
          </ul>
          {!wh && items.length < costs.containerBundles && (
            <Link to={`/search?origin=${origin.id}&stock=origin`} className="btn-outline">+ Add more bundles that load at {origin.name}</Link>
          )}

          <div className="card delivery">
            <h2>Delivery</h2>
            <StatePicker label="Deliver to state" />
            {mode === "own" && (
              <>
                <label className="port-pick">US port of entry
                  <select value={portId} onChange={(e) => store.setContainer({ portId: e.target.value })}>
                    {usPorts.map((x) => {
                      const r = ranked.find((y) => y.port.id === x.id);
                      return <option key={x.id} value={x.id}>{x.name} · {money(r.total)}{r === ranked[0] ? " (cheapest)" : ""}</option>;
                    })}
                  </select>
                </label>
                <table className="port-rank">
                  <caption>Cheapest ports for {stateById[prefs.stateId].name}</caption>
                  <tbody>
                    {ranked.slice(0, 4).map((r) => (
                      <tr key={r.port.id} className={r.port.id === portId ? "active" : ""}>
                        <th>{r.port.name}</th>
                        <td>{money(r.total)}</td>
                        <td>{money(r.perSqft, true)}/sq ft</td>
                        <td>≈ {r.days} days</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </>
            )}
            {mode === "shared" && (
              <div className="sailing-pick">
                <span className="opt-label">Choose a sailing from {origin.name}</span>
                {sailings.map((s) => {
                  const f = free(s);
                  return (
                    <label key={s.id} className={`sailing ${f < items.length ? "full" : ""}`}>
                      <input type="radio" name="sailing" checked={sailing?.id === s.id} disabled={f < items.length} onChange={() => store.setContainer({ sharedId: s.id })} />
                      <span><b>→ {portById[s.port].name}</b> · departs {s.depart} · book by {s.cutoff}</span>
                      <span className="fill"><i style={{ width: `${((costs.containerBundles - f) / costs.containerBundles) * 100}%` }} /></span>
                      <span>{f} slots free</span>
                    </label>
                  );
                })}
                {!sailing && <p className="warn">No scheduled sailing has {items.length} free slots. Remove a bundle or switch to your own container.</p>}
              </div>
            )}
            {wh && <p className="small">Truck with forklift from {wh.city}. No dock or warehouse needed at your site.</p>}
          </div>
        </div>

        <aside>
          {result && !tooMany && <CostBreakdown result={result} title={`Delivered to ${stateById[prefs.stateId].name}${portId ? ` via ${portById[portId].name}` : ""}`} />}

          <form className="card checkout" onSubmit={checkout}>
            <h2>Checkout</h2>
            {!user || user.role !== "buyer" ? (
              <p>
                <Link to="/login?role=buyer&next=/container" className="btn-red btn-block">Sign in as a buyer to check out</Link>
              </p>
            ) : (
              <>
                <p className="small">Buying as <b>{user.company || user.name}</b></p>
                <div className="grid-2">
                  <label>Delivery street<input value={addr.street} onChange={(e) => setAddr({ ...addr, street: e.target.value })} required /></label>
                  <label>City<input value={addr.city} onChange={(e) => setAddr({ ...addr, city: e.target.value })} required /></label>
                  <label>ZIP<input value={addr.zip} onChange={(e) => setAddr({ ...addr, zip: e.target.value })} required pattern="[0-9]{5}" title="5-digit ZIP" /></label>
                  <label>Site phone<input value={addr.phone} onChange={(e) => setAddr({ ...addr, phone: e.target.value })} required /></label>
                </div>
                <fieldset className="pay">
                  <legend>Payment method</legend>
                  {payMethods.map((m) => (
                    <label key={m.id}>
                      <input type="radio" name="pay" checked={pay === m.id} onChange={() => setPay(m.id)} />
                      <span><b>{m.name}</b><small>{m.note}</small></span>
                    </label>
                  ))}
                </fieldset>
                <label className="check">
                  <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} required />
                  <span>I understand the price is an estimate until Stonet confirms freight and duties, and that my payment stays in escrow until delivery.</span>
                </label>
                <div className="due">
                  <span>{mode === "shared" ? `Due now: ${costs.sharedDepositPct}% deposit to hold your space` : "Due now (held in escrow)"}</span>
                  <b>{money(mode === "shared" ? deposit : result?.total || 0)}</b>
                  {mode === "shared" && <span className="muted small">Balance {money((result?.total || 0) - deposit)} when the container is full, before it sails.</span>}
                </div>
                <button className="btn-red btn-lg btn-block" disabled={!result || tooMany || (mode === "shared" && !sailing)}>
                  {mode === "shared" ? "Reserve my space" : "Place order"}
                </button>
                <p className="muted small">Prototype: no payment is taken and nothing is sent.</p>
              </>
            )}
          </form>
        </aside>
      </div>
    </div>
  );
}
