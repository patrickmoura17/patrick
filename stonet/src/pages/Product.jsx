import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { categoryById, money, productById, products, supplierById, varietyById } from "../data.js";
import { useStore } from "../store.jsx";
import StoneSwatch from "../components/StoneSwatch.jsx";
import ProductCard from "../components/ProductCard.jsx";
import InquiryModal from "../components/InquiryModal.jsx";
import { Flag, SectionTitle, Stars, VerifiedBadge } from "../components/Layout.jsx";
import NotFound from "./NotFound.jsx";

export default function Product() {
  const { id } = useParams();
  const p = productById[id];
  const [view, setView] = useState(0);
  const [finish, setFinish] = useState(p?.defaultFinish);
  const [thickness, setThickness] = useState(p?.thicknesses[0]);
  const [qty, setQty] = useState(p?.moq);
  const [modal, setModal] = useState(null);
  const { isSaved, toggleSaved } = useStore();

  if (!p) return <NotFound />;
  const sup = supplierById[p.supplierId];
  const v = varietyById[p.varietyId];
  const tier = [...p.tiers].reverse().find((t) => qty >= t.min) || p.tiers[0];
  const belowMoq = qty < p.moq;
  const related = products.filter((x) => x.id !== p.id && (x.varietyId === p.varietyId || (x.cat === p.cat && x.formId === p.formId))).slice(0, 4);
  const fromSupplier = products.filter((x) => x.supplierId === sup.id && x.id !== p.id).slice(0, 4);

  return (
    <div className="wrap">
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link to="/">Home</Link> › <Link to={`/search?cat=${p.cat}`}>{categoryById[p.cat].name}</Link> › <span>{v.name} {p.form}</span>
      </nav>

      <div className="pdp">
        <div className="gallery">
          <div className="gallery-main">
            <StoneSwatch key={`${view}-${finish}`} varietyId={p.varietyId} seed={p.seed + view * 17} finish={finish} />
          </div>
          <div className="thumbs">
            {[0, 1, 2, 3].map((i) => (
              <button key={i} className={`thumb ${view === i ? "active" : ""}`} onClick={() => setView(i)} aria-label={`View ${i + 1}`}>
                <StoneSwatch varietyId={p.varietyId} seed={p.seed + i * 17} finish={finish} />
              </button>
            ))}
          </div>
          <p className="muted small">Illustration of the stone's typical colour and veining. Natural stone varies from block to block: ask the supplier for photos of the actual slabs.</p>
        </div>

        <div className="pdp-info">
          <h1>{p.title}</h1>
          <div className="row gap-sm muted small">
            <Stars value={p.rating} /> · {p.sold.toLocaleString()} {p.unit} sold · <Flag flag={sup.flag} label={`Stock in ${sup.country}`} />
            {p.salePct > 0 && <span className="badge badge-sale">On sale −{p.salePct}%</span>}
            {p.isNew && <span className="badge badge-new">New arrival</span>}
          </div>
          <ul className="inv-facts">
            <li><span>Block</span><b>{p.block}</b></li>
            <li><span>Bundle</span><b>{p.bundle}</b></li>
            <li><span>{p.formId === "slab" ? "Slabs" : "Lots"} in bundle</span><b>{p.slabs}</b></li>
            <li><span>Grade</span><b>{p.grade}</b></li>
          </ul>

          <div className="tiers">
            {p.tiers.map((t) => (
              <div key={t.min} className={`tier ${t === tier && !belowMoq ? "active" : ""}`}>
                <b>{money(t.price)}{p.salePct > 0 && <s>{money(t.was)}</s>}</b>
                <span>{t.max ? `${t.min}–${t.max}` : `≥ ${t.min}`} {p.unit}</span>
              </div>
            ))}
          </div>

          <div className="options">
            <div>
              <span className="opt-label">Finish</span>
              <div className="opt-row">
                {p.finishes.map((f) => (
                  <button key={f} className={`opt ${finish === f ? "active" : ""}`} onClick={() => setFinish(f)}>{f}</button>
                ))}
              </div>
            </div>
            <div>
              <span className="opt-label">Thickness</span>
              <div className="opt-row">
                {p.thicknesses.map((t) => (
                  <button key={t} className={`opt ${thickness === t ? "active" : ""}`} onClick={() => setThickness(t)}>{t}</button>
                ))}
              </div>
            </div>
            <div>
              <label className="opt-label" htmlFor="qty">Quantity ({p.unit})</label>
              <div className="qty">
                <input id="qty" type="number" min={1} value={qty} onChange={(e) => setQty(Math.max(1, Number(e.target.value) || 1))} />
                <span className="muted small">Min. order {p.moq} {p.unit}</span>
              </div>
            </div>
          </div>

          <div className="estimate">
            {belowMoq ? (
              <span className="warn">Below the minimum order of {p.moq} {p.unit}. You can still ask the supplier.</span>
            ) : (
              <>
                <span>Estimated total (ex-works)</span>
                <b>{money(tier.price * qty)}</b>
                <span className="muted small">{qty} {p.unit} × {money(tier.price)}. Freight and duties quoted separately.</span>
              </>
            )}
          </div>

          <div className="row gap wrap-row">
            <button className="btn-dark btn-lg" onClick={() => setModal("inquiry")}>Contact supplier</button>
            {p.samples && <button className="btn btn-lg" onClick={() => setModal("sample")}>Request sample</button>}
            <button className={`btn btn-lg ${isSaved(p.id) ? "btn-saved" : ""}`} onClick={() => toggleSaved(p.id)}>
              {isSaved(p.id) ? "♥ Saved" : "♡ Save"}
            </button>
          </div>

          <ul className="facts">
            <li><span>Lead time</span>{p.leadDays} days</li>
            <li><span>Shipping terms</span>FOB, CIF, DAP</li>
            <li><span>Packing</span>{p.formId === "slab" ? "Fumigated wooden A-frames / bundles" : "Wooden crates with foam lining"}</li>
            <li><span>Samples</span>{p.samples ? "Available (buyer pays courier)" : "Not offered"}</li>
          </ul>
        </div>

        <aside className="card sup-box">
          <Link to={`/supplier/${sup.id}`} className="sup-box-name">{sup.name}</Link>
          <span className="muted small">{sup.flag} {sup.city}, {sup.country}</span>
          <div className="row gap-sm">{sup.verified && <VerifiedBadge />}<Stars value={sup.rating} /></div>
          <dl>
            <dt>Business type</dt><dd>{sup.type}</dd>
            <dt>In business since</dt><dd>{sup.since}</dd>
            <dt>Response time</dt><dd>≤ {sup.responseHours} h</dd>
            <dt>Response rate</dt><dd>{sup.responseRate}%</dd>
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
            <tr><th>Product form</th><td>{p.form}</td><th>Origin</th><td>{p.origin}</td></tr>
            <tr><th>Available finishes</th><td>{p.finishes.join(", ")}</td><th>Thickness</th><td>{p.thicknesses.join(", ")}</td></tr>
            <tr><th>Selling unit</th><td>{p.unit}</td><th>Minimum order</th><td>{p.moq} {p.unit}</td></tr>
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
          <SectionTitle>Similar products</SectionTitle>
          <div className="product-grid">{related.map((x) => <ProductCard key={x.id} p={x} />)}</div>
        </section>
      )}

      {modal && <InquiryModal product={p} kind={modal} defaults={{ quantity: qty, finish, thickness }} onClose={() => setModal(null)} />}
    </div>
  );
}
