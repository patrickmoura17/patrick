import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { supplierById } from "../data.js";
import { ymd } from "../logistics.js";
import { useStore } from "../store.jsx";

const slots = ["08:00", "09:30", "11:00", "13:00", "14:30", "16:00"];

// Book a live video call so the supplier (or a Stonet inspector) can show
// the actual slabs in the bundle before the buyer pays.
export default function VideoCallModal({ product, onClose }) {
  const sup = supplierById[product.supplierId];
  const { addCall, user } = useStore();
  const days = Array.from({ length: 10 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i + 1);
    return d;
  }).filter((d) => d.getDay() !== 0);
  const [f, setF] = useState({ date: ymd(days[0]), time: slots[1], with: "supplier", app: "Google Meet", name: user?.name || "", email: user?.email || "", note: "" });
  const [sent, setSent] = useState(null);
  const first = useRef(null);
  useEffect(() => {
    first.current?.focus();
    const esc = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [onClose]);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;

  function submit(e) {
    e.preventDefault();
    setSent(addCall({ ...f, tz, productId: product.id, supplierId: sup.id }));
  }

  return (
    <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="call-title">
        <button className="modal-close" onClick={onClose} aria-label="Close">×</button>
        {sent ? (
          <div className="sent">
            <div className="sent-icon">✓</div>
            <h3 id="call-title">Video call requested</h3>
            <p>{sent.date} at {sent.time} ({tz}) on {sent.app}. {sup.name} confirms within {sup.responseHours} hours and sends the link. Reference <b>{sent.id}</b>.</p>
            <div className="row gap">
              <Link to="/account?tab=calls" className="btn btn-primary" onClick={onClose}>My video calls</Link>
              <button className="btn" onClick={onClose}>Close</button>
            </div>
          </div>
        ) : (
          <form onSubmit={submit}>
            <h3 id="call-title">Schedule a video call to see the slabs</h3>
            <p className="muted small">Bundle {product.bundle} · {product.title} · {sup.flag} {sup.name}</p>
            <label>Day
              <select ref={first} value={f.date} onChange={set("date")}>
                {days.map((d) => <option key={ymd(d)} value={ymd(d)}>{d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })}</option>)}
              </select>
            </label>
            <span className="opt-label">Time ({tz})</span>
            <div className="opt-row">
              {slots.map((t) => (
                <button type="button" key={t} className={`opt ${f.time === t ? "active" : ""}`} onClick={() => setF({ ...f, time: t })}>{t}</button>
              ))}
            </div>
            <div className="grid-3">
              <label>Who shows the slabs
                <select value={f.with} onChange={set("with")}>
                  <option value="supplier">The supplier</option>
                  <option value="inspector">A Stonet inspector</option>
                </select>
              </label>
              <label>App
                <select value={f.app} onChange={set("app")}>{["Google Meet", "Zoom", "WhatsApp video", "Microsoft Teams"].map((x) => <option key={x}>{x}</option>)}</select>
              </label>
              <label>Email<input type="email" value={f.email} onChange={set("email")} required /></label>
            </div>
            <div className="grid-3">
              <label>Your name<input value={f.name} onChange={set("name")} required /></label>
            </div>
            <label>What should they show you?
              <textarea rows={2} value={f.note} onChange={set("note")} placeholder="e.g. every slab front and back under daylight, measure the thickness, show the bundle tag" />
            </label>
            <div className="row gap end">
              <button type="button" className="btn" onClick={onClose}>Cancel</button>
              <button className="btn btn-primary">Request video call</button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
