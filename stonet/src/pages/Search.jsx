import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { categories, categoryById, countries, searchProducts } from "../data.js";
import { originById, originPorts, warehouses } from "../logistics.js";
import ProductCard from "../components/ProductCard.jsx";
import { StatePicker } from "../components/Layout.jsx";

const allFinishes = ["Polished", "Honed", "Leathered", "Brushed", "Matte", "Flamed", "Filled & honed", "Natural cleft"];

export default function Search() {
  const [params, setParams] = useSearchParams();
  const [showFilters, setShowFilters] = useState(false);
  const q = params.get("q") || "";
  const cat = params.get("cat") || "";
  const cs = params.getAll("country");
  const finish = params.get("finish") || "";
  const verified = params.get("verified") === "1";
  const thickness = params.get("thick") || "";
  const origin = params.get("origin") || "";
  const stock = params.get("stock") || "";
  const priceMax = params.get("price") ? Number(params.get("price")) : null;
  const sort = params.get("sort") || "best";
  const onlyNew = params.get("new") === "1";
  const onlySale = params.get("sale") === "1";

  const results = searchProducts({ q, cat, countries: cs, finish, verified, thickness, origin, stock, priceMax, onlyNew, onlySale, sort });

  function update(key, value, multi = false) {
    const p = new URLSearchParams(params);
    if (multi) {
      const cur = p.getAll(key);
      p.delete(key);
      const next = cur.includes(value) ? cur.filter((x) => x !== value) : [...cur, value];
      next.forEach((x) => p.append(key, x));
    } else if (value === "" || value == null || value === false) p.delete(key);
    else p.set(key, value === true ? "1" : value);
    setParams(p, { replace: true });
  }

  const prefix = onlyNew ? "New arrivals" : onlySale ? "On sale" : stock === "us" ? "US warehouse stock" : stock.startsWith("WH-") ? `Stock in ${warehouses.find((w) => w.id === stock)?.name}` : stock === "origin" ? "Ships from origin" : "";
  const heading = [prefix, q && `“${q}”`, cat && categoryById[cat]?.name, origin && `Loads at ${originById[origin]?.name}`].filter(Boolean).join(" · ") || "Full inventory";
  const activeFilters = (onlyNew ? 1 : 0) + (onlySale ? 1 : 0) + cs.length + (finish ? 1 : 0) + (verified ? 1 : 0) + (thickness ? 1 : 0) + (origin ? 1 : 0) + (stock ? 1 : 0) + (priceMax ? 1 : 0) + (cat ? 1 : 0);

  return (
    <div className="wrap search-page">
      <button className="filters-toggle btn" onClick={() => setShowFilters(!showFilters)} aria-expanded={showFilters}>
        {showFilters ? "Hide filters" : `Filters${activeFilters ? ` (${activeFilters})` : ""}`}
      </button>
      <aside className={`filters ${showFilters ? "open" : ""}`} aria-label="Filters">
        <div className="filters-head">
          <h3>Filters</h3>
          {activeFilters > 0 && <Link to={q ? `/search?q=${encodeURIComponent(q)}` : "/search"} className="small">Clear all</Link>}
        </div>

        <fieldset>
          <legend>Where the bundle is</legend>
          <label className="radio"><input type="radio" name="stock" checked={!stock} onChange={() => update("stock", "")} /> Anywhere</label>
          <label className="radio"><input type="radio" name="stock" checked={stock === "origin"} onChange={() => update("stock", "origin")} /> At origin (container)</label>
          <label className="radio"><input type="radio" name="stock" checked={stock === "us"} onChange={() => update("stock", "us")} /> In a US warehouse</label>
          {warehouses.map((w) => (
            <label key={w.id} className="radio sub"><input type="radio" name="stock" checked={stock === w.id} onChange={() => update("stock", w.id)} /> {w.name}</label>
          ))}
        </fieldset>

        <fieldset>
          <legend>Stone type</legend>
          <label className="radio"><input type="radio" name="cat" checked={!cat} onChange={() => update("cat", "")} /> All</label>
          {categories.map((c) => (
            <label key={c.id} className="radio"><input type="radio" name="cat" checked={cat === c.id} onChange={() => update("cat", c.id)} /> {c.name}</label>
          ))}
        </fieldset>

        <fieldset>
          <legend>Show</legend>
          <label className="check"><input type="checkbox" checked={onlyNew} onChange={(e) => update("new", e.target.checked)} /> New arrivals</label>
          <label className="check"><input type="checkbox" checked={onlySale} onChange={(e) => update("sale", e.target.checked)} /> On sale</label>
          <label className="check"><input type="checkbox" checked={verified} onChange={(e) => update("verified", e.target.checked)} /> Verified suppliers only</label>
        </fieldset>

        <fieldset>
          <legend>Country of origin</legend>
          {countries.map((c) => (
            <label key={c} className="check"><input type="checkbox" checked={cs.includes(c)} onChange={() => update("country", c, true)} /> {c}</label>
          ))}
        </fieldset>

        <fieldset>
          <legend>Finish</legend>
          <select value={finish} onChange={(e) => update("finish", e.target.value)}>
            <option value="">Any finish</option>
            {allFinishes.map((f) => <option key={f}>{f}</option>)}
          </select>
        </fieldset>

        <fieldset>
          <legend>Thickness</legend>
          <select value={thickness} onChange={(e) => update("thick", e.target.value)}>
            <option value="">Any</option>
            <option>2 cm</option>
            <option>3 cm</option>
          </select>
        </fieldset>

        <fieldset>
          <legend>Loading port</legend>
          <select value={origin} onChange={(e) => update("origin", e.target.value)}>
            <option value="">Any port</option>
            {originPorts.map((o) => <option key={o.id} value={o.id}>{o.name}, {o.country}</option>)}
          </select>
        </fieldset>

        <fieldset>
          <legend>Price up to</legend>
          <select value={priceMax ?? ""} onChange={(e) => update("price", e.target.value)}>
            <option value="">Any</option>
            {[6, 10, 15, 20, 30].map((n) => <option key={n} value={n}>${n} per sq ft</option>)}
          </select>
        </fieldset>
      </aside>

      <section className="results">
        <div className="results-head">
          <div>
            <h1>{heading}</h1>
            <span className="muted">{results.length} bundles · sold by the bundle</span>
          </div>
          <div className="results-tools">
          <StatePicker />
          <label className="sort">Sort by
            <select value={sort} onChange={(e) => update("sort", e.target.value === "best" ? "" : e.target.value)}>
              <option value="best">Best match</option>
              <option value="priceAsc">Price per sq ft: low to high</option>
              <option value="priceDesc">Price per sq ft: high to low</option>
              <option value="bundleAsc">Bundle total: low to high</option>
              <option value="rating">Rating</option>
            </select>
          </label>
          </div>
        </div>

        {results.length ? (
          <div className="product-grid product-grid-3">
            {results.map((p) => <ProductCard key={p.id} p={p} />)}
          </div>
        ) : (
          <div className="empty card">
            <h3>No bundles match these filters</h3>
            <p>Try fewer filters, or post a buying request and let suppliers find you.</p>
            <Link to="/rfq" className="btn btn-primary">Post a buying request</Link>
          </div>
        )}
      </section>
    </div>
  );
}
