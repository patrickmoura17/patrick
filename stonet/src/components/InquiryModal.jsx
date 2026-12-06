import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { supplierById } from "../data.js";
import { useStore } from "../store.jsx";

export default function InquiryModal({ product, kind = "inquiry", defaults = {}, onClose }) {
  const sup = supplierById[product.supplierId];
  const { addInquiry } = useStore();
  const [sent, setSent] = useState(null);
  const [form, setForm] = useState({
    quantity: defaults.quantity || product.moq,
    finish: defaults.finish || product.defaultFinish,
    thickness: defaults.thickness || product.thicknesses[0],
    message:
      kind === "sample"
        ? `Hello, please send a sample of ${product.title} (${defaults.finish || product.defaultFinish}). Shipping address and courier account below.`
        : `Hello, I'm interested in ${product.title}. Please quote your best price, packing details and lead time.`,
    name: "",
    company: "",
    email: "",
  });
  const first = useRef(null);
  useEffect(() => {
    first.current?.focus();
    const esc = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [onClose]);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  function submit(e) {
    e.preventDefault();
    setSent(addInquiry({ ...form, kind, productId: product.id, supplierId: sup.id, quantity: Number(form.quantity) }));
  }

  return (
    <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="inq-title">
        <button className="modal-close" onClick={onClose} aria-label="Close">×</button>
        {sent ? (
          <div className="sent">
            <div className="sent-icon">✓</div>
            <h3 id="inq-title">{kind === "sample" ? "Sample request sent" : "Inquiry sent"}</h3>
            <p>{sup.name} usually replies within {sup.responseHours} hours. Reference <b>{sent.id}</b>.</p>
            <p className="muted small">In this prototype nothing leaves your browser; the request is saved under My Stonet.</p>
            <div className="row gap">
              <Link to="/account" className="btn btn-primary" onClick={onClose}>View in My Stonet</Link>
              <button className="btn" onClick={onClose}>Keep browsing</button>
            </div>
          </div>
        ) : (
          <form onSubmit={submit}>
            <h3 id="inq-title">{kind === "sample" ? "Request a sample" : "Contact supplier"}</h3>
            <p className="muted small">To: {sup.flag} {sup.name} · {product.title}</p>
            <div className="grid-3">
              {kind !== "sample" && (
                <label>Quantity ({product.unit})
                  <input ref={first} type="number" min={1} value={form.quantity} onChange={set("quantity")} required />
                </label>
              )}
              <label>Finish
                <select value={form.finish} onChange={set("finish")}>
                  {product.finishes.map((f) => <option key={f}>{f}</option>)}
                </select>
              </label>
              <label>Thickness
                <select value={form.thickness} onChange={set("thickness")}>
                  {product.thicknesses.map((t) => <option key={t}>{t}</option>)}
                </select>
              </label>
            </div>
            <label>Message
              <textarea rows={4} value={form.message} onChange={set("message")} required />
            </label>
            <div className="grid-3">
              <label>Your name<input ref={kind === "sample" ? first : null} value={form.name} onChange={set("name")} required /></label>
              <label>Company<input value={form.company} onChange={set("company")} /></label>
              <label>Email<input type="email" value={form.email} onChange={set("email")} required /></label>
            </div>
            <div className="row gap end">
              <button type="button" className="btn" onClick={onClose}>Cancel</button>
              <button className="btn btn-primary">{kind === "sample" ? "Send sample request" : "Send inquiry"}</button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
