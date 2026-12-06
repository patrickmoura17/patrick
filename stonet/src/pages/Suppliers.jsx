import { Link, useParams, useSearchParams } from "react-router-dom";
import { countries, products, supplierById, suppliers, varietyById } from "../data.js";
import StoneSwatch from "../components/StoneSwatch.jsx";
import ProductCard from "../components/ProductCard.jsx";
import { Stars, VerifiedBadge } from "../components/Layout.jsx";
import NotFound from "./NotFound.jsx";

export function SupplierDirectory() {
  const [params, setParams] = useSearchParams();
  const country = params.get("country") || "";
  const list = suppliers.filter((s) => !country || s.country === country).sort((a, b) => b.verified - a.verified || b.rating - a.rating);
  return (
    <div className="wrap section">
      <div className="results-head">
        <div>
          <h1>Supplier directory</h1>
          <span className="muted">{list.length} quarries, factories and distributors</span>
        </div>
        <label className="sort">Country
          <select value={country} onChange={(e) => setParams(e.target.value ? { country: e.target.value } : {})}>
            <option value="">All countries</option>
            {countries.map((c) => <option key={c}>{c}</option>)}
          </select>
        </label>
      </div>
      <div className="dir-list">
        {list.map((s) => (
          <Link key={s.id} to={`/supplier/${s.id}`} className="card dir-row">
            <div className="dir-swatches">
              {s.varieties.slice(0, 4).map((v, i) => <StoneSwatch key={v} varietyId={v} seed={i + 5} rounded={false} />)}
            </div>
            <div className="dir-body">
              <div className="row gap-sm"><b className="dir-name">{s.name}</b>{s.verified && <VerifiedBadge />}</div>
              <span className="muted small">{s.flag} {s.city}, {s.country} · {s.type} · since {s.since}</span>
              <p>{s.about}</p>
              <span className="small">Stones: {s.varieties.map((v) => varietyById[v].name).join(", ")}</span>
            </div>
            <div className="dir-stats">
              <Stars value={s.rating} />
              <span className="muted small">{s.reviews} reviews</span>
              <span className="small">Replies ≤ {s.responseHours} h</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export function SupplierProfile() {
  const { id } = useParams();
  const s = supplierById[id];
  if (!s) return <NotFound />;
  const list = products.filter((p) => p.supplierId === s.id);
  return (
    <>
      <section className="sup-hero">
        <StoneSwatch varietyId={s.varieties[0]} seed={9} className="hero-bg" rounded={false} />
        <div className="wrap sup-hero-inner">
          <div>
            <h1>{s.name}</h1>
            <p>{s.flag} {s.city}, {s.country} · {s.type} · since {s.since}</p>
            <div className="row gap-sm">{s.verified && <VerifiedBadge />}<Stars value={s.rating} /> <span>({s.reviews} reviews)</span></div>
          </div>
          <Link to={`/rfq?supplier=${s.id}`} className="btn btn-accent btn-lg">Request a quote</Link>
        </div>
      </section>
      <div className="wrap section sup-layout">
        <div>
          <h2>About</h2>
          <p>{s.about}</p>
          <h2>Products ({list.length})</h2>
          <div className="product-grid product-grid-3">{list.map((p) => <ProductCard key={p.id} p={p} />)}</div>
        </div>
        <aside className="card sup-box">
          <h3>Company facts</h3>
          <dl>
            <dt>Employees</dt><dd>{s.employees}</dd>
            <dt>Response time</dt><dd>≤ {s.responseHours} h</dd>
            <dt>Response rate</dt><dd>{s.responseRate}%</dd>
            <dt>Main stones</dt><dd>{s.varieties.map((v) => varietyById[v].name).join(", ")}</dd>
          </dl>
          <h3>Certifications</h3>
          <div className="certs">{s.certs.map((c) => <span key={c} className="chip">{c}</span>)}</div>
          {!s.verified && <p className="warn small">This supplier has not completed Stonet verification yet. Ask for business documents before paying.</p>}
        </aside>
      </div>
    </>
  );
}
