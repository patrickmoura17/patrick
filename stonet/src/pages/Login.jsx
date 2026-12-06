import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { suppliers } from "../data.js";
import { useStore } from "../store.jsx";
import { SectionTitle } from "../components/Layout.jsx";

// Separate buyer and seller sign-in. Prototype only: no password is checked
// or stored, the account just lives in this browser.
export default function Login() {
  const [params] = useSearchParams();
  const [role, setRole] = useState(params.get("role") === "seller" ? "seller" : "buyer");
  const [f, setF] = useState({ name: "", company: "", email: "", password: "", taxId: "", supplierId: suppliers[0].id });
  const { login } = useStore();
  const nav = useNavigate();
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  function submit(e) {
    e.preventDefault();
    const sup = suppliers.find((s) => s.id === f.supplierId);
    const company = role === "seller" && f.supplierId !== "new" ? sup.name : f.company;
    login({ role, name: f.name, email: f.email, company, taxId: f.taxId, supplierId: role === "seller" && f.supplierId !== "new" ? f.supplierId : null });
    nav(params.get("next") || (role === "seller" ? "/seller" : "/account"));
  }

  return (
    <div className="wrap narrow">
      <SectionTitle as="h1">Sign in or register</SectionTitle>
      <div className="seg seg-wide" role="tablist" aria-label="Account type">
        <button role="tab" aria-selected={role === "buyer"} className={role === "buyer" ? "active" : ""} onClick={() => setRole("buyer")}>I'm a buyer<small>Importers, distributors, fabricators, builders</small></button>
        <button role="tab" aria-selected={role === "seller"} className={role === "seller" ? "active" : ""} onClick={() => setRole("seller")}>I'm a seller<small>Quarries, factories and exporters</small></button>
      </div>
      <form className="card login-form" onSubmit={submit}>
        <div className="grid-2">
          <label>Your name<input value={f.name} onChange={set("name")} required autoComplete="name" /></label>
          <label>Work email<input type="email" value={f.email} onChange={set("email")} required autoComplete="email" /></label>
          {role === "seller" ? (
            <label>Company
              <select value={f.supplierId} onChange={set("supplierId")}>
                {suppliers.map((s) => <option key={s.id} value={s.id}>{s.name} (demo account)</option>)}
                <option value="new">New exporter: register a company</option>
              </select>
            </label>
          ) : (
            <label>Company<input value={f.company} onChange={set("company")} required autoComplete="organization" /></label>
          )}
          {role === "seller" && f.supplierId === "new" && <label>Company name<input value={f.company} onChange={set("company")} required /></label>}
          <label>{role === "buyer" ? "EIN or resale certificate no." : "Export licence / tax ID"}<input value={f.taxId} onChange={set("taxId")} placeholder="Optional in the prototype" /></label>
          <label>Password<input type="password" value={f.password} onChange={set("password")} required autoComplete="current-password" /></label>
        </div>
        <button className="btn-red btn-lg btn-block">{role === "buyer" ? "Continue as buyer" : "Continue to seller portal"}</button>
        <p className="muted small">Prototype: any password works and nothing is sent. A real launch needs verified business accounts (KYB) for both sides.</p>
      </form>
    </div>
  );
}
