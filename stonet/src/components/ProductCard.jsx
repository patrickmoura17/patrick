import { Link } from "react-router-dom";
import { categoryById, money, supplierById, varietyById } from "../data.js";
import { warehouseById } from "../logistics.js";
import { useStore } from "../store.jsx";
import StoneSwatch from "./StoneSwatch.jsx";
import { Flag } from "./Layout.jsx";
import AppCard from "./AppCard.jsx";
import { useIsPhone } from "../hooks.js";

// Slab-yard inventory card: picture, name, spec list, where the stock sits,
// grade and thickness, price per sq ft, then "View Price" for the full breakdown.
export default function ProductCard({ p }) {
  const phone = useIsPhone();
  if (phone) return <AppCard p={p} />;
  return <DesktopCard p={p} />;
}

function DesktopCard({ p }) {
  const sup = supplierById[p.supplierId];
  const v = varietyById[p.varietyId];
  const { isSaved, toggleSaved } = useStore();
  const saved = isSaved(p.id);
  const wh = p.warehouseId && warehouseById[p.warehouseId];
  return (
    <article className="pcard">
      <Link to={`/product/${p.id}`} className="pcard-media" aria-label={p.title}>
        <StoneSwatch varietyId={p.varietyId} seed={p.seed} finish={p.finish} rounded={false} />
        {p.salePct > 0 && <span className="ribbon ribbon-sale">−{p.salePct}%</span>}
        {p.isNew && !p.salePct && <span className="ribbon">New</span>}
      </Link>
      <button className={`save-btn ${saved ? "saved" : ""}`} onClick={() => toggleSaved(p.id)} aria-pressed={saved} aria-label={saved ? "Remove from saved" : "Save bundle"}>
        {saved ? "♥" : "♡"}
      </button>
      <div className="pcard-body">
        <Link to={`/product/${p.id}`} className="pcard-name">{v.name}</Link>
        <ul className="pcard-specs">
          <li><b>Composition:</b> {categoryById[p.cat].name}</li>
          <li><b>Block:</b> {p.block}</li>
          <li><b>Bundle:</b> {p.bundle}</li>
          <li><b>Finish:</b> {p.finish}</li>
          <li><b>Slab Quantity:</b> {p.slabs}</li>
        </ul>
        <Flag flag={wh ? "🇺🇸" : sup.flag} label={`Stock in ${wh ? wh.name.split(" /")[0] : sup.country}`} />
        <div className="pcard-grade">
          {p.grade} <span className={p.thickness.startsWith("2") ? "t-red" : "t-blue"}>{p.thickness.replace(" ", "")}</span>
        </div>
        <div className="pcard-price">
          <b>{money(p.perSqft, true)}</b>/sq ft
          {p.wasPerSqft && <s>{money(p.wasPerSqft, true)}</s>}
          <span className="incoterm">{wh ? "US stock" : "FOB"}</span>
        </div>
        <Link to={`/product/${p.id}`} className="btn-dark">
          <span aria-hidden="true">$</span> View Price
        </Link>
      </div>
    </article>
  );
}
