import { Link } from "react-router-dom";
import { categoryById, money, supplierById, varietyById } from "../data.js";
import { useStore } from "../store.jsx";
import StoneSwatch from "./StoneSwatch.jsx";
import { Flag } from "./Layout.jsx";

// Inventory-style card: picture, centred name, a short spec list, where the
// stock sits, grade and thickness, then one action button.
export default function ProductCard({ p }) {
  const sup = supplierById[p.supplierId];
  const v = varietyById[p.varietyId];
  const { isSaved, toggleSaved } = useStore();
  const saved = isSaved(p.id);
  const thick = p.thicknesses[p.thicknesses.length - 1];
  return (
    <article className="pcard">
      <Link to={`/product/${p.id}`} className="pcard-media" aria-label={p.title}>
        <StoneSwatch varietyId={p.varietyId} seed={p.seed} finish={p.defaultFinish} rounded={false} />
        {p.salePct > 0 && <span className="ribbon ribbon-sale">−{p.salePct}%</span>}
        {p.isNew && !p.salePct && <span className="ribbon">New</span>}
      </Link>
      <button className={`save-btn ${saved ? "saved" : ""}`} onClick={() => toggleSaved(p.id)} aria-pressed={saved} aria-label={saved ? "Remove from saved" : "Save product"}>
        {saved ? "♥" : "♡"}
      </button>
      <div className="pcard-body">
        <Link to={`/product/${p.id}`} className="pcard-name">{v.name}</Link>
        <span className="pcard-form">{p.form}</span>
        <ul className="pcard-specs">
          <li><b>Composition:</b> {categoryById[p.cat].name}</li>
          <li><b>Block:</b> {p.block}</li>
          <li><b>Bundle:</b> {p.bundle}</li>
          <li><b>Finish:</b> {p.defaultFinish}</li>
          <li><b>{p.formId === "slab" ? "Slab" : "Lot"} quantity:</b> {p.slabs}</li>
        </ul>
        <Flag flag={sup.flag} label={`Stock in ${sup.country}`} />
        <div className="pcard-grade">
          {p.grade} <span className={thick.startsWith("2") ? "t-red" : "t-blue"}>{thick.replace(" ", "")}</span>
        </div>
        <div className="pcard-price">
          from <b>{money(p.priceFrom)}</b> / {p.unit}
          {p.salePct > 0 && <s>{money(p.tiers[2].was)}</s>}
        </div>
        <Link to={`/product/${p.id}`} className="btn-dark">
          <span aria-hidden="true">$</span> View price
        </Link>
      </div>
    </article>
  );
}
