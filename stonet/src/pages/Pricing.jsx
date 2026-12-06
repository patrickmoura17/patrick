import { Link } from "react-router-dom";
import { money } from "../data.js";
import { loadCosts, warehouses } from "../logistics.js";
import { SectionTitle } from "../components/Layout.jsx";

export default function Pricing() {
  const c = loadCosts();
  const plans = Object.entries(c.sellerPlans);
  return (
    <div className="wrap">
      <SectionTitle as="h1">How Stonet works</SectionTitle>
      <p className="lead">Low fees on both sides; Stonet earns from volume. The exporter earns more and the importer pays less, because the bundle goes straight from the quarry to the buyer's site.</p>

      <ol className="steps">
        <li><b>Pick bundles.</b> Every listing shows the supplier's price per sq ft and an estimate delivered to your state.</li>
        <li><b>Choose how it ships.</b> Fill your own container (up to {c.containerBundles} bundles) or secure space on a shared one.</li>
        <li><b>Choose the port.</b> Houston, Los Angeles, New York/New Jersey and seven more. We show which is cheapest for your state.</li>
        <li><b>See the real slabs.</b> Book a video call, then a Stonet inspector checks every slab and the container loading.</li>
        <li><b>Pay into escrow.</b> Stonet buys FOB from the supplier and handles freight, customs and the truck.</li>
        <li><b>Truck + forklift delivery.</b> State to state, straight to your site. No warehouse needed.</li>
        <li><b>Confirm and release.</b> The seller is paid once you confirm the delivery.</li>
      </ol>

      <section className="section">
        <SectionTitle>Buyer fees</SectionTitle>
        <div className="fee-grid">
          <div className="card"><b className="big">{c.buyerFeePct}%</b><span>service fee on the material price. Covers escrow, inspections coordination and the delivery guarantee.</span></div>
          <div className="card"><b className="big">At cost</b><span>freight, insurance, duties, customs fees and trucking: shown line by line before you pay.</span></div>
          <div className="card"><b className="big">{c.sharedDepositPct}%</b><span>deposit holds your space on a shared container; the balance is due when it's full.</span></div>
        </div>
      </section>

      <section className="section">
        <SectionTitle>Seller plans</SectionTitle>
        <div className="plan-grid">
          {plans.map(([id, p]) => (
            <div key={id} className={`card plan ${id === "partner" ? "featured" : ""}`}>
              <h3>{p.name}</h3>
              <b className="big">{p.priceYear ? `${money(p.priceYear)}` : "$0"}<small>{p.priceYear ? "/year" : ""}</small></b>
              <ul>
                <li><b>{p.commissionPct}%</b> commission per sale</li>
                <li>{p.warehouseBundles ? `${p.warehouseBundles} bundle spaces in US warehouses included` : "Pay-as-you-go warehouse space"}</li>
                <li>{p.placement} listing placement</li>
                <li>Payout by wire{id !== "free" ? " or Visa B2B Connect (planned)" : ""}</li>
              </ul>
              <Link to="/login?role=seller" className={id === "partner" ? "btn-red" : "btn-dark"}>Start selling</Link>
            </div>
          ))}
        </div>
        <p className="muted small">Free accounts pay a higher commission; the annual subscription lowers it and includes warehouse space. Figures are draft assumptions and can be changed under <Link to="/settings">Cost assumptions</Link>.</p>
      </section>

      <section className="section">
        <SectionTitle>Consign stock to US warehouses</SectionTitle>
        <p>Sellers can ship bundles ahead (CFR) to a Stonet partner warehouse. Buyers then get them in days instead of weeks.</p>
        <div className="fee-grid">
          {warehouses.map((w) => <div key={w.id} className="card"><b>{w.name}</b><span>{w.city}</span></div>)}
        </div>
      </section>
    </div>
  );
}
