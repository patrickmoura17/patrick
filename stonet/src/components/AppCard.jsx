import { Link } from "react-router-dom";
import { categoryById, money, supplierById, varietyById } from "../data.js";
import { flagCode } from "../hooks.js";
import StoneSwatch from "./StoneSwatch.jsx";

const YEAR = new Date().getFullYear();
const shapes = ["1 / 1", "4 / 5", "1 / 1", "3 / 4", "5 / 4"];

export const bundleTitle = (p) => `${varietyById[p.varietyId].name} ${categoryById[p.cat].name.toLowerCase()} slabs, ${p.finish.toLowerCase()}, ${p.thickness.replace(" ", "")}, bundle of ${p.slabs}`;

// Feed card for the phone app: picture, two-line title, price, minimum
// order, supplier trust line and sales count.
export default function AppCard({ p }) {
  const sup = supplierById[p.supplierId];
  const v = varietyById[p.varietyId];
  const certs = sup.certs.filter((c) => c === "CE" || c.startsWith("ISO")).slice(0, 2);
  return (
    <article className="acard">
      <Link to={`/product/${p.id}`} className="acard-media" style={{ aspectRatio: shapes[p.seed % shapes.length] }} aria-label={bundleTitle(p)}>
        <StoneSwatch varietyId={p.varietyId} seed={p.seed} finish={p.finish} rounded={false} />
        {p.warehouseId ? <span className="acard-tag us">US stock</span> : p.salePct > 0 ? <span className="acard-tag sale">−{p.salePct}%</span> : p.isNew ? <span className="acard-tag">New</span> : null}
      </Link>
      <Link to={`/search?q=${encodeURIComponent(v.name)}`} className="acard-similar" aria-label={`Find bundles like ${v.name}`}>
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3" /><circle cx="11.5" cy="11.5" r="3.5" /><path d="M14 14l2.5 2.5" /></svg>
      </Link>
      <Link to={`/product/${p.id}`} className="acard-body">
        {certs.length > 0 && <span className="acard-cert">{certs.join(" · ")} certified</span>}
        <span className="acard-title">{bundleTitle(p)}</span>
        <span className="acard-price">
          <b>{money(p.perSqft, true)}</b><small>/sq ft</small>
          {p.wasPerSqft && <s>{money(p.wasPerSqft, true)}</s>}
        </span>
        <span className="acard-moq">MOQ: 1 bundle · {money(p.priceTotal)}</span>
        <span className="acard-trust">
          {sup.verified && <b className="verified">Verified</b>}
          <span>{YEAR - sup.since} yrs · {flagCode(sup.flag)}</span>
        </span>
        {p.sold > 0 && <span className="acard-sold">{p.sold} sold</span>}
        <span className="acard-guarantee">
          <svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true"><path d="M8 1l5.5 2v4.2c0 3.5-2.4 6.2-5.5 7.3C4.9 13.4 2.5 10.7 2.5 7.2V3z" fill="currentColor" /><path d="M5.5 8l1.8 1.8L10.8 6" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
          Escrow &amp; inspection
        </span>
      </Link>
    </article>
  );
}
