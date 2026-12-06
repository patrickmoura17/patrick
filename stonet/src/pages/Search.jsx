import { Link, useSearchParams } from "react-router-dom";
import { categories, categoryById, countries, searchProducts } from "../data.js";
import ProductCard from "../components/ProductCard.jsx";

const allFinishes = ["Polished", "Honed", "Leathered", "Brushed", "Matte", "Flamed", "Tumbled", "Natural cleft"];

export default function Search() {
  const [params, setParams] = useSearchParams();
  const q = params.get("q") || "";
  const cat = params.get("cat") || "";
  const cs = params.getAll("country");
  const finish = params.get("finish") || "";
  const verified = params.get("verified") === "1";
  const maxMoq = params.get("moq") ? Number(params.get("moq")) : null;
  const priceMax = params.get("price") ? Number(params.get("price")) : null;
  const sort = params.get("sort") || "best";
  const onlyNew = params.get("new") === "1";
  const onlySale = params.get("sale") === "1";

  const results = searchProducts({ q, cat, countries: cs, finish, verified, maxMoq, priceMax, onlyNew, onlySale, sort });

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

  const prefix = onlyNew ? "New arrivals" : onlySale ? "On sale" : "";
  const heading = [prefix, q && `“${q}”`, cat && categoryById[cat]?.name].filter(Boolean).join(" · ") || "Full inventory";
  const activeFilters = (onlyNew ? 1 : 0) + (onlySale ? 1 : 0) + cs.length + (finish ? 1 : 0) + (verified ? 1 : 0) + (maxMoq ? 1 : 0) + (priceMax ? 1 : 0) + (cat ? 1 : 0);

  return (
    <div className="wrap search-page">
      <aside className="filters" aria-label="Filters">
        <div className="filters-head">
          <h3>Filters</h3>
          {activeFilters > 0 && <Link to={q ? `/search?q=${encodeURIComponent(q)}` : "/search"} className="small">Clear all</Link>}
        </div>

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
          <legend>Max. minimum order</legend>
          <select value={maxMoq ?? ""} onChange={(e) => update("moq", e.target.value)}>
            <option value="">Any</option>
            {[20, 50, 100, 200].map((n) => <option key={n} value={n}>≤ {n} units</option>)}
          </select>
        </fieldset>

        <fieldset>
          <legend>Starting price up to</legend>
          <select value={priceMax ?? ""} onChange={(e) => update("price", e.target.value)}>
            <option value="">Any</option>
            {[30, 60, 100, 200].map((n) => <option key={n} value={n}>${n} per unit</option>)}
          </select>
        </fieldset>
      </aside>

      <section className="results">
        <div className="results-head">
          <div>
            <h1>{heading}</h1>
            <span className="muted">{results.length} products</span>
          </div>
          <label className="sort">Sort by
            <select value={sort} onChange={(e) => update("sort", e.target.value === "best" ? "" : e.target.value)}>
              <option value="best">Best match</option>
              <option value="priceAsc">Price: low to high</option>
              <option value="priceDesc">Price: high to low</option>
              <option value="rating">Rating</option>
              <option value="moq">Lowest minimum order</option>
            </select>
          </label>
        </div>

        {results.length ? (
          <div className="product-grid product-grid-3">
            {results.map((p) => <ProductCard key={p.id} p={p} />)}
          </div>
        ) : (
          <div className="empty card">
            <h3>No products match these filters</h3>
            <p>Try fewer filters, or post a buying request and let suppliers find you.</p>
            <Link to="/rfq" className="btn btn-primary">Post a buying request</Link>
          </div>
        )}
      </section>
    </div>
  );
}
