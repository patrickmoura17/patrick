import { useState } from "react";
import { defaultCosts, loadCosts, saveCosts } from "../logistics.js";
import { SectionTitle } from "../components/Layout.jsx";

const regionNames = { brazil: "Brazil", china: "China", med: "Mediterranean (IT/GR/ES/PT)", emed: "East Med (TR/EG)", india: "India / Pakistan", blacksea: "Black Sea (Ukraine)" };

function Num({ label, value, onChange, step = 1 }) {
  return (
    <label className="num">
      <span>{label}</span>
      <input type="number" step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} />
    </label>
  );
}

// Edit the placeholder rates the cost engine uses. Saved in this browser.
export default function Settings() {
  const [c, setC] = useState(loadCosts);
  const [saved, setSaved] = useState(false);
  const put = (path) => (v) => {
    setSaved(false);
    setC((old) => {
      const next = structuredClone(old);
      let o = next;
      for (const k of path.slice(0, -1)) o = o[k];
      o[path[path.length - 1]] = v;
      return next;
    });
  };
  function save() {
    saveCosts(c);
    setSaved(true);
  }
  function reset() {
    saveCosts({});
    setC(structuredClone(defaultCosts));
    setSaved(true);
  }

  return (
    <div className="wrap">
      <SectionTitle as="h1">Cost assumptions</SectionTitle>
      <p className="lead">Every delivered price on Stonet is built from these numbers. They are placeholders: replace them with your forwarder, customs broker and trucking quotes. Saved in this browser only.</p>
      <div className="row gap">
        <button className="btn-red" onClick={save}>Save</button>
        <button className="btn" onClick={reset}>Reset to defaults</button>
        {saved && <span className="ok" role="status">Saved. Prices across the site now use these numbers.</span>}
      </div>

      <section className="section">
        <SectionTitle>Ocean freight, 20' container (USD)</SectionTitle>
        <div className="scroll-x"><table className="settings-table">
          <thead><tr><th>From</th><th>East coast</th><th>Gulf</th><th>West coast</th><th>Transit days E / G / W</th></tr></thead>
          <tbody>
            {Object.keys(c.freight).map((r) => (
              <tr key={r}>
                <th>{regionNames[r]}</th>
                {["east", "gulf", "west"].map((k) => <td key={k}><input type="number" aria-label={`${regionNames[r]} ${k} freight`} value={c.freight[r][k]} onChange={(e) => put(["freight", r, k])(Number(e.target.value))} /></td>)}
                <td className="days">{["east", "gulf", "west"].map((k) => <input key={k} type="number" aria-label={`${regionNames[r]} ${k} days`} value={c.transitDays[r][k]} onChange={(e) => put(["transitDays", r, k])(Number(e.target.value))} />)}</td>
              </tr>
            ))}
          </tbody>
        </table></div>
      </section>

      <section className="section">
        <SectionTitle>Duties & tariffs by origin (% of goods)</SectionTitle>
        <p className="muted small">Placeholders. US tariffs on stone change often and depend on the HTS code and country; confirm with a licensed customs broker.</p>
        <div className="num-grid">
          {Object.keys(c.dutyPct).map((k) => <Num key={k} label={k} value={c.dutyPct[k]} onChange={put(["dutyPct", k])} step={0.5} />)}
        </div>
      </section>

      <section className="section">
        <SectionTitle>Per-container costs (USD)</SectionTitle>
        <div className="num-grid">
          <Num label="Customs broker" value={c.containerFixed.customsBroker} onChange={put(["containerFixed", "customsBroker"])} />
          <Num label="ISF filing" value={c.containerFixed.isfFiling} onChange={put(["containerFixed", "isfFiling"])} />
          <Num label="Port + drayage" value={c.containerFixed.portAndDrayage} onChange={put(["containerFixed", "portAndDrayage"])} />
          <Num label="Slab inspection" value={c.containerFixed.slabInspection} onChange={put(["containerFixed", "slabInspection"])} />
          <Num label="Loading inspection" value={c.containerFixed.loadingInspection} onChange={put(["containerFixed", "loadingInspection"])} />
          <Num label="Insurance %" value={c.insurancePct} onChange={put(["insurancePct"])} step={0.05} />
          <Num label="MPF %" value={c.mpfPct} onChange={put(["mpfPct"])} step={0.0001} />
          <Num label="MPF min" value={c.mpfMin} onChange={put(["mpfMin"])} />
          <Num label="MPF max" value={c.mpfMax} onChange={put(["mpfMax"])} />
          <Num label="HMF %" value={c.hmfPct} onChange={put(["hmfPct"])} step={0.005} />
          <Num label="Bundles per container" value={c.containerBundles} onChange={put(["containerBundles"])} />
          <Num label="Max weight (lb)" value={c.containerMaxLb} onChange={put(["containerMaxLb"])} step={500} />
        </div>
      </section>

      <section className="section">
        <SectionTitle>Truck + forklift and shared containers</SectionTitle>
        <div className="num-grid">
          <Num label="Full truck $/mile" value={c.truckPerMileFull} onChange={put(["truckPerMileFull"])} step={0.1} />
          <Num label="Per bundle $/mile" value={c.truckPerMileBundle} onChange={put(["truckPerMileBundle"])} step={0.05} />
          <Num label="Forklift per stop" value={c.forkliftPerStop} onChange={put(["forkliftPerStop"])} />
          <Num label="Min. per bundle" value={c.inlineMinPerBundle} onChange={put(["inlineMinPerBundle"])} />
          <Num label="Consolidation per bundle" value={c.sharedConsolidationPerBundle} onChange={put(["sharedConsolidationPerBundle"])} />
          <Num label="Shared deposit %" value={c.sharedDepositPct} onChange={put(["sharedDepositPct"])} />
        </div>
      </section>

      <section className="section">
        <SectionTitle>Stonet fees</SectionTitle>
        <div className="num-grid">
          <Num label="Buyer fee %" value={c.buyerFeePct} onChange={put(["buyerFeePct"])} step={0.5} />
          {Object.entries(c.sellerPlans).map(([id, p]) => (
            <div key={id} className="num-group">
              <b>{p.name} plan</b>
              <Num label="Commission %" value={p.commissionPct} onChange={put(["sellerPlans", id, "commissionPct"])} step={0.5} />
              <Num label="Price / year" value={p.priceYear} onChange={put(["sellerPlans", id, "priceYear"])} step={100} />
              <Num label="Warehouse bundles" value={p.warehouseBundles} onChange={put(["sellerPlans", id, "warehouseBundles"])} />
            </div>
          ))}
          <Num label="Local distributor markup % (comparison)" value={c.distributorMarkupPct} onChange={put(["distributorMarkupPct"])} />
        </div>
      </section>
    </div>
  );
}
