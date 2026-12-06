import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { products } from "../data.js";
import { loadCosts, originById, originPorts, portById, sharedContainers, usPorts } from "../logistics.js";
import { useStore } from "../store.jsx";
import { SectionTitle } from "../components/Layout.jsx";

export default function Shared() {
  const [params, setParams] = useSearchParams();
  const origin = params.get("origin") || "";
  const port = params.get("port") || "";
  const store = useStore();
  const nav = useNavigate();
  const costs = loadCosts();
  const all = sharedContainers();
  const list = all.filter((s) => (!origin || s.origin === origin) && (!port || s.port === port));
  const today = new Date();
  const set = (k, v) => {
    const p = new URLSearchParams(params);
    v ? p.set(k, v) : p.delete(k);
    setParams(p, { replace: true });
  };
  const mine = store.containerItems;
  const myOrigin = mine.length && !mine[0].warehouseId ? mine[0].origin : null;

  return (
    <div className="wrap">
      <SectionTitle as="h1">Shared containers</SectionTitle>
      <p className="lead">
        Don't need a whole container? Buy one or more bundles and secure your space on a scheduled container. Pay a {costs.sharedDepositPct}% deposit now; the balance is due when the container is full. If it doesn't fill by the cut-off, you choose: wait for the next sailing or get the deposit back.
      </p>
      <div className="filters-row">
        <label>From
          <select value={origin} onChange={(e) => set("origin", e.target.value)}>
            <option value="">All origin ports</option>
            {originPorts.map((o) => <option key={o.id} value={o.id}>{o.name}, {o.country}</option>)}
          </select>
        </label>
        <label>To
          <select value={port} onChange={(e) => set("port", e.target.value)}>
            <option value="">All US ports</option>
            {usPorts.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
          </select>
        </label>
        <span className="muted small">{list.length} sailings</span>
      </div>
      <div className="shared-grid">
        {list.map((s) => {
          const taken = s.filled + (store.sharedTaken[s.id] || 0);
          const freeSlots = costs.containerBundles - taken;
          const daysLeft = Math.max(0, Math.ceil((new Date(s.cutoff + "T00:00") - today) / 86400000));
          const o = originById[s.origin];
          const avail = products.filter((p) => p.origin === s.origin && !p.warehouseId).length;
          return (
            <article key={s.id} className="card shared-card">
              <div className="lane"><b>{o.name}</b><span>→</span><b>{portById[s.port].name}</b></div>
              <span className="muted small">{o.country} · container {s.id}</span>
              <div className="slots" aria-label={`${taken} of ${costs.containerBundles} slots taken`}>
                {Array.from({ length: costs.containerBundles }, (_, i) => <i key={i} className={i < taken ? "on" : ""} />)}
              </div>
              <span><b>{freeSlots}</b> of {costs.containerBundles} bundle slots free</span>
              <dl>
                <dt>Book by</dt><dd>{s.cutoff} ({daysLeft} days)</dd>
                <dt>Departs</dt><dd>{s.depart}</dd>
              </dl>
              {myOrigin === s.origin && freeSlots >= mine.length ? (
                <button className="btn-red" onClick={() => { store.setContainer({ mode: "shared", sharedId: s.id }); nav("/container"); }}>Put my {mine.length} bundle{mine.length > 1 ? "s" : ""} on this container</button>
              ) : (
                <Link to={`/search?origin=${s.origin}&stock=origin`} className="btn-dark">Pick bundles ({avail} available)</Link>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
