import { Link, useSearchParams } from "react-router-dom";
import { categoryById, money, productById, supplierById, varietyById } from "../data.js";
import { originById, portById, stateById, warehouseById } from "../logistics.js";
import { orderSteps, useStore } from "../store.jsx";
import ProductCard from "../components/ProductCard.jsx";

const date = (iso) => new Date(iso).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });

export default function Account() {
  const { rfqs, inquiries, saved, closeRfq, orders, calls, user, advanceOrder } = useStore();
  const [params, setParams] = useSearchParams();
  const tab = params.get("tab") || "orders";
  const placed = params.get("placed");
  const setTab = (t) => setParams({ tab: t });
  const tabs = [
    ["orders", `Orders (${orders.length})`],
    ["calls", `Video calls (${calls.length})`],
    ["rfqs", `Buying requests (${rfqs.length})`],
    ["inquiries", `Inquiries & samples (${inquiries.length})`],
    ["saved", `Saved bundles (${saved.length})`],
  ];

  return (
    <div className="wrap section">
      <h1>My Stonet</h1>
      {!user && <p className="muted"><Link to="/login?role=buyer&next=/account">Sign in as a buyer</Link> to check out. Activity below is kept in this browser.</p>}
      {placed && <p className="ok" role="status">Order {placed} placed. Track every step below.</p>}
      <div className="tabs" role="tablist">
        {tabs.map(([id, label]) => (
          <button key={id} role="tab" aria-selected={tab === id} className={tab === id ? "active" : ""} onClick={() => setTab(id)}>{label}</button>
        ))}
      </div>

      {tab === "orders" && (
        orders.length ? (
          <div className="list">
            {orders.map((o) => {
              const steps = orderSteps(o);
              return (
                <div key={o.id} className={`card order ${o.id === placed ? "highlight" : ""}`}>
                  <div className="order-head">
                    <div>
                      <b>{o.id}</b> · {o.items.length} bundle{o.items.length > 1 ? "s" : ""} · {o.mode === "own" ? "Own container" : o.mode === "shared" ? `Shared container ${o.sharedId}` : `US stock from ${warehouseById[o.warehouseId].name}`}
                      <div className="muted small">
                        {date(o.createdAt)} · {o.origin ? `${originById[o.origin].name} → ${portById[o.portId].name} → ` : ""}{stateById[o.stateId].name} · ≈ {o.days} days door to door
                      </div>
                      <div className="small">{o.items.map((pid) => productById[pid] && `${varietyById[productById[pid].varietyId].name} #${productById[pid].bundle}`).filter(Boolean).join(", ")}</div>
                    </div>
                    <div className="list-side">
                      <b>{money(o.total)}</b>
                      <span className="muted small">{o.mode === "shared" ? `Deposit paid ${money(o.deposit)}` : "Held in escrow"}</span>
                    </div>
                  </div>
                  <ol className="timeline">
                    {steps.map((s, i) => (
                      <li key={s.key} className={i < o.step ? "done" : i === o.step ? "current" : ""}>{s.label}</li>
                    ))}
                  </ol>
                  {o.step < steps.length - 1 && (
                    <button className="btn btn-sm" onClick={() => advanceOrder(o.id)}>Simulate next step (demo)</button>
                  )}
                </div>
              );
            })}
          </div>
        ) : <Empty text="No orders yet. Build a container or reserve space on a shared one." cta="/container" label="Go to my container" />
      )}

      {tab === "calls" && (
        calls.length ? (
          <div className="list">
            {calls.map((c) => {
              const p = productById[c.productId];
              return (
                <div key={c.id} className="card list-row">
                  <div>
                    <b>{c.date} at {c.time}</b> <span className="muted small">({c.tz})</span> · {c.app}
                    <div className="small"><Link to={`/product/${c.productId}`}>{p ? `${p.title}, bundle ${p.bundle}` : c.productId}</Link> · with {c.with === "inspector" ? "a Stonet inspector" : supplierById[c.supplierId]?.name}</div>
                  </div>
                  <div className="list-side"><span className={`status ${c.status === "Requested" ? "status-open" : ""}`}>{c.status}</span></div>
                </div>
              );
            })}
          </div>
        ) : <Empty text="Book a video call from any bundle page to see the real slabs." cta="/search" label="Browse bundles" />
      )}

      {tab === "rfqs" && (
        rfqs.length ? (
          <div className="list">
            {rfqs.map((r) => (
              <div key={r.id} className="card list-row">
                <div>
                  <b>{r.quantity} {r.unit} · {r.varietyId ? varietyById[r.varietyId].name : categoryById[r.cat].name} {(r.form || "").toLowerCase()}</b>
                  <div className="muted small">{r.id} · posted {date(r.createdAt)} · {r.finish}, {r.thickness} · {r.incoterm} {r.port}</div>
                  <div className="small">Sent to {r.matched.length} supplier{r.matched.length === 1 ? "" : "s"}: {r.matched.map((id) => supplierById[id]?.name).join(", ") || "none yet"}</div>
                </div>
                <div className="list-side">
                  <span className={`status ${r.status === "Open" ? "status-open" : ""}`}>{r.status === "Open" ? "Awaiting quotes" : "Closed"}</span>
                  {r.status === "Open" && <button className="btn btn-sm" onClick={() => closeRfq(r.id)}>Close request</button>}
                </div>
              </div>
            ))}
          </div>
        ) : <Empty text="You haven't posted any buying requests." cta="/rfq" label="Post a buying request" />
      )}

      {tab === "inquiries" && (
        inquiries.length ? (
          <div className="list">
            {inquiries.map((q) => {
              const p = productById[q.productId];
              return (
                <div key={q.id} className="card list-row">
                  <div>
                    <b>{q.kind === "sample" ? "Sample request" : "Inquiry"}: <Link to={`/product/${q.productId}`}>{p?.title}</Link></b>
                    <div className="muted small">{q.id} · {date(q.createdAt)} · to {supplierById[q.supplierId]?.name}</div>
                    <div className="small">{p ? `Bundle ${p.bundle} · ` : ""}{q.finish}, {q.thickness}</div>
                  </div>
                  <div className="list-side"><span className="status status-open">Awaiting reply</span></div>
                </div>
              );
            })}
          </div>
        ) : <Empty text="No inquiries yet. Contact a supplier from any product page." cta="/search" label="Browse products" />
      )}

      {tab === "saved" && (
        saved.length ? (
          <div className="product-grid">{saved.map((id) => productById[id] && <ProductCard key={id} p={productById[id]} />)}</div>
        ) : <Empty text="Tap ♡ on any bundle to save it here." cta="/search" label="Browse bundles" />
      )}
    </div>
  );
}

function Empty({ text, cta, label }) {
  return (
    <div className="card empty">
      <p>{text}</p>
      <Link to={cta} className="btn btn-primary">{label}</Link>
    </div>
  );
}
