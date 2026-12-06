import { Link } from "react-router-dom";
import { money, supplierById } from "../data.js";
import { useStore } from "../store.jsx";
import StoneSwatch from "./StoneSwatch.jsx";
import { VerifiedBadge } from "./Layout.jsx";

export default function ProductCard({ p }) {
  const sup = supplierById[p.supplierId];
  const { isSaved, toggleSaved } = useStore();
  const saved = isSaved(p.id);
  return (
    <article className="card product-card">
      <Link to={`/product/${p.id}`} className="product-media">
        <StoneSwatch varietyId={p.varietyId} seed={p.seed} finish={p.defaultFinish} rounded={false} />
        <span className="chip chip-on-media">{p.form}</span>
      </Link>
      <button className={`save-btn ${saved ? "saved" : ""}`} onClick={() => toggleSaved(p.id)} aria-pressed={saved} aria-label={saved ? "Remove from saved" : "Save product"}>
        {saved ? "♥" : "♡"}
      </button>
      <div className="product-body">
        <Link to={`/product/${p.id}`} className="product-title">{p.title}</Link>
        <div className="price">
          {money(p.priceFrom)}–{money(p.priceTo)} <span>/ {p.unit}</span>
        </div>
        <div className="muted small">Min. order: {p.moq} {p.unit}</div>
        <div className="product-sup">
          <Link to={`/supplier/${sup.id}`}>{sup.flag} {sup.name}</Link>
          {sup.verified && <VerifiedBadge />}
        </div>
      </div>
    </article>
  );
}
