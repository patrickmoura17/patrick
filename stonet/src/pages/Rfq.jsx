import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { categories, categoryById, supplierById, suppliers, varieties, varietyById } from "../data.js";
import { useStore } from "../store.jsx";

const ports = ["Los Angeles, US", "New York / New Jersey, US", "Houston, US", "Rotterdam, NL", "Felixstowe, UK", "Jebel Ali, AE", "Sydney, AU", "Santos, BR", "Mumbai, IN", "Singapore, SG"];

export function matchSuppliers(rfq) {
  if (rfq.supplierId) return [supplierById[rfq.supplierId]].filter(Boolean);
  return suppliers.filter((s) =>
    s.varieties.some((v) => (rfq.varietyId ? v === rfq.varietyId : varietyById[v].cat === rfq.cat))
  );
}

export default function Rfq() {
  const [params] = useSearchParams();
  const supplierId = params.get("supplier") || "";
  const { addRfq } = useStore();
  const [done, setDone] = useState(null);
  const [f, setF] = useState({
    cat: params.get("cat") || "marble",
    varietyId: "",
    form: "Slabs",
    quantity: params.get("qty") || 6,
    unit: "bundles",
    finish: "Polished",
    thickness: "2 cm",
    port: ports[0],
    incoterm: "CIF",
    targetPrice: "",
    needBy: "",
    details: params.get("details") || "",
    name: "",
    company: "",
    email: "",
  });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value, ...(k === "cat" ? { varietyId: "" } : {}) });
  const matches = matchSuppliers({ ...f, supplierId });

  function submit(e) {
    e.preventDefault();
    setDone(addRfq({ ...f, supplierId, quantity: Number(f.quantity), matched: matches.map((s) => s.id) }));
  }

  if (done) {
    return (
      <div className="wrap section narrow">
        <div className="card sent">
          <div className="sent-icon">✓</div>
          <h1>Buying request posted</h1>
          <p>
            <b>{done.id}</b>: {done.quantity} {done.unit} of {done.varietyId ? varietyById[done.varietyId].name : categoryById[done.cat].name} {done.form.toLowerCase()}, delivered {done.incoterm} {done.port}.
          </p>
          <p>Sent to {done.matched.length} matching supplier{done.matched.length === 1 ? "" : "s"}. Quotes will appear under My Stonet.</p>
          <p className="muted small">Prototype: the request is stored only in this browser and no supplier is contacted.</p>
          <div className="row gap center">
            <Link to="/account" className="btn btn-primary">Go to My Stonet</Link>
            <button className="btn" onClick={() => setDone(null)}>Post another</button>
          </div>
        </div>
      </div>
    );
  }

  const varietyOptions = varieties.filter((v) => v.cat === f.cat);

  return (
    <div className="wrap section rfq-layout">
      <form className="card rfq-form" onSubmit={submit}>
        <h1>Post a buying request</h1>
        <p className="muted">
          {supplierId ? <>Ask <b>{supplierById[supplierId]?.name}</b> for a quote.</> : "Describe what you need once. Matching suppliers reply with quotes."}
        </p>

        <h3>Product</h3>
        <div className="grid-3">
          <label>Stone type
            <select value={f.cat} onChange={set("cat")}>{categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select>
          </label>
          <label>Variety (optional)
            <select value={f.varietyId} onChange={set("varietyId")}>
              <option value="">Any {categoryById[f.cat].name.toLowerCase()}</option>
              {varietyOptions.map((v) => <option key={v.id} value={v.id}>{v.name}</option>)}
            </select>
          </label>
          <label>Product form
            <select value={f.form} onChange={set("form")}>{["Slabs", "Tiles", "Countertops", "Vanity Tops", "Mosaic Sheets", "Pavers", "Blocks", "Cut-to-size"].map((x) => <option key={x}>{x}</option>)}</select>
          </label>
          <label>Finish
            <select value={f.finish} onChange={set("finish")}>{["Polished", "Honed", "Leathered", "Brushed", "Flamed", "Tumbled", "Matte", "Any"].map((x) => <option key={x}>{x}</option>)}</select>
          </label>
          <label>Thickness
            <select value={f.thickness} onChange={set("thickness")}>{["1 cm", "1.2 cm", "2 cm", "3 cm", "5 cm", "Other"].map((x) => <option key={x}>{x}</option>)}</select>
          </label>
          <label>Quantity
            <span className="row gap-sm">
              <input type="number" min={1} value={f.quantity} onChange={set("quantity")} required />
              <select value={f.unit} onChange={set("unit")} aria-label="Unit">{["bundles", "containers", "sq ft"].map((x) => <option key={x}>{x}</option>)}</select>
            </span>
          </label>
        </div>

        <h3>Delivery &amp; budget</h3>
        <div className="grid-3">
          <label>Destination port
            <select value={f.port} onChange={set("port")}>{ports.map((x) => <option key={x}>{x}</option>)}</select>
          </label>
          <label>Shipping terms
            <select value={f.incoterm} onChange={set("incoterm")}>{["FOB", "CIF", "DAP", "EXW"].map((x) => <option key={x}>{x}</option>)}</select>
          </label>
          <label>Target price per unit (USD)
            <input type="number" min={0} value={f.targetPrice} onChange={set("targetPrice")} placeholder="Optional" />
          </label>
          <label>Needed by
            <input type="date" value={f.needBy} onChange={set("needBy")} />
          </label>
        </div>
        <label>Details
          <textarea rows={4} value={f.details} onChange={set("details")} placeholder="Sizes, edge profiles, project type, packing or certification requirements…" />
        </label>

        <h3>Your details</h3>
        <div className="grid-3">
          <label>Name<input value={f.name} onChange={set("name")} required /></label>
          <label>Company<input value={f.company} onChange={set("company")} /></label>
          <label>Email<input type="email" value={f.email} onChange={set("email")} required /></label>
        </div>
        <div className="row end"><button className="btn btn-primary btn-lg">Post request</button></div>
      </form>

      <aside className="card rfq-side">
        <h3>{matches.length} matching supplier{matches.length === 1 ? "" : "s"}</h3>
        <ul className="match-list">
          {matches.map((s) => (
            <li key={s.id}><span>{s.flag}</span><span><b>{s.name}</b><br /><span className="muted small">{s.country} · replies ≤ {s.responseHours} h</span></span></li>
          ))}
        </ul>
        {matches.length === 0 && <p className="muted small">No listed supplier carries this variety yet; the request will stay open for new suppliers.</p>}
        <h3>Tips for better quotes</h3>
        <ul className="tips">
          <li>Give slab or tile sizes and edge details.</li>
          <li>Name your port and shipping terms so freight is included.</li>
          <li>Ask for photos of the actual bundle before paying.</li>
        </ul>
      </aside>
    </div>
  );
}
