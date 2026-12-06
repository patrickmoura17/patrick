import { useState } from "react";
import { Link } from "react-router-dom";
import { categoryById, productById, supplierById, varietyById } from "../data.js";
import { useStore } from "../store.jsx";
import ProductCard from "../components/ProductCard.jsx";

const date = (iso) => new Date(iso).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });

export default function Account() {
  const { rfqs, inquiries, saved, closeRfq } = useStore();
  const [tab, setTab] = useState("rfqs");
  const tabs = [
    ["rfqs", `Buying requests (${rfqs.length})`],
    ["inquiries", `Inquiries & samples (${inquiries.length})`],
    ["saved", `Saved products (${saved.length})`],
  ];

  return (
    <div className="wrap section">
      <h1>My Stonet</h1>
      <div className="tabs" role="tablist">
        {tabs.map(([id, label]) => (
          <button key={id} role="tab" aria-selected={tab === id} className={tab === id ? "active" : ""} onClick={() => setTab(id)}>{label}</button>
        ))}
      </div>

      {tab === "rfqs" && (
        rfqs.length ? (
          <div className="list">
            {rfqs.map((r) => (
              <div key={r.id} className="card list-row">
                <div>
                  <b>{r.quantity} {r.unit} · {r.varietyId ? varietyById[r.varietyId].name : categoryById[r.cat].name} {r.form.toLowerCase()}</b>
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
                    <div className="small">{q.kind !== "sample" && `${q.quantity} ${p?.unit} · `}{q.finish}, {q.thickness}</div>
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
        ) : <Empty text="Tap ♡ on any product to save it here." cta="/search" label="Browse products" />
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
