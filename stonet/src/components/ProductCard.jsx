import { Link } from "react-router-dom";
import { categoryById, money, supplierById, varietyById } from "../data.js";
import { deliveredEstimate, stateById, warehouseById } from "../logistics.js";
import { useStore } from "../store.jsx";
import StoneSwatch from "./StoneSwatch.jsx";
import { Flag } from "./Layout.jsx";

// Inventory card for one bundle: picture, name, spec list, where the stock
// sits, grade and thickness, the listed price and a delivered estimate.
export default function ProductCard({ p }) {
  const sup = supplierById[p.supplierId];
  const v = varietyById[p.varietyId];
  const { isSaved, toggleSaved, prefs } = useStore();
  const saved = isSaved(p.id);
  const est = deliveredEstimate(p, prefs.stateId);
  const where = p.warehouseId ? `In US warehouse · ${warehouseById[p.warehouseId].name}` : `Ships from ${sup.country}`;
  return (
    <article className="pcard">
      <Link to={`/product/${p.id}`} className="pcard-media" aria-label={p.title}>
        <StoneSwatch varietyId={p.varietyId} seed={p.seed} finish={p.finish} rounded={false} />
        {p.salePct > 0 && <span className="ribbon ribbon-sale">−{p.salePct}%</span>}
        {p.isNew && !p.salePct && <span className="ribbon">New</span>}
        {p.warehouseId && <span className="ribbon ribbon-us">US stock</span>}
      </Link>
      <button className={`save-btn ${saved ? "saved" : ""}`} onClick={() => toggleSaved(p.id)} aria-pressed={saved} aria-label={saved ? "Remove from saved" : "Save bundle"}>
        {saved ? "♥" : "♡"}
      </button>
      <div className="pcard-body">
        <Link to={`/product/${p.id}`} className="pcard-name">{v.name}</Link>
        <span className="pcard-form">{categoryById[p.cat].name} · bundle of {p.slabs} slabs</span>
        <ul className="pcard-specs">
          <li><b>Block / Bundle:</b> {p.block} / {p.bundle}</li>
          <li><b>Finish:</b> {p.finish}</li>
          <li><b>Slab size:</b> {p.slabSize}</li>
          <li><b>Bundle:</b> {p.sqft} sq ft · {p.weightLb.toLocaleString()} lb</li>
        </ul>
        <Flag flag={p.warehouseId ? "🇺🇸" : sup.flag} label={where} />
        <div className="pcard-grade">
          {p.grade} <span className={p.thickness.startsWith("2") ? "t-red" : "t-blue"}>{p.thickness.replace(" ", "")}</span>
        </div>
        <div className="pcard-price">
          <span className="incoterm">{p.incoterm}</span> <b>{money(p.perSqft, true)}</b>/sq ft
          {p.wasPerSqft && <s>{money(p.wasPerSqft, true)}</s>}
          <span className="pcard-bundle">Bundle {money(p.priceTotal)}</span>
        </div>
        <div className="pcard-delivered" title="Estimate: one bundle, cheapest port, truck + forklift to your state. Duties and fees included.">
          Delivered to {stateById[prefs.stateId].id} ≈ <b>{money(est.perSqft, true)}</b>/sq ft
        </div>
        <Link to={`/product/${p.id}`} className="btn-dark">
          <span aria-hidden="true">$</span> View price &amp; ship
        </Link>
      </div>
    </article>
  );
}
