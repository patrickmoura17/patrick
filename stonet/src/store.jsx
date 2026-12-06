import { createContext, useContext, useEffect, useState } from "react";
import { productById } from "./data.js";
import { loadCosts } from "./logistics.js";

// Everything a visitor does is kept in this browser's localStorage; the
// prototype has no server, no real login and moves no money.
const KEY = "stonet:v2";
const empty = {
  user: null, // { role: "buyer" | "seller", name, company, email, supplierId? }
  prefs: { stateId: "TX" },
  container: { mode: "own", items: [], portId: "", sharedId: "" },
  orders: [],
  calls: [],
  rfqs: [],
  inquiries: [],
  saved: [],
  viewed: [], // recently opened bundles, newest first
  listings: [], // seller's new bundles, pending inspection
  consignments: [],
  sellerPlan: "free",
  sharedTaken: {}, // sharedId -> slots this browser booked
};

function load() {
  try {
    const s = JSON.parse(localStorage.getItem(KEY) || "{}");
    return { ...empty, ...s, prefs: { ...empty.prefs, ...s.prefs }, container: { ...empty.container, ...s.container } };
  } catch {
    return empty;
  }
}

const id = (prefix) => `${prefix}-${Date.now().toString(36).toUpperCase()}${Math.floor(Math.random() * 36).toString(36).toUpperCase()}`;

export const ORDER_STEPS = [
  { key: "paid", label: "Payment held in Stonet escrow" },
  { key: "filled", label: "Shared container full", sharedOnly: true },
  { key: "inspected", label: "Slabs inspected at origin" },
  { key: "loaded", label: "Container loading inspected & sealed" },
  { key: "sailed", label: "Departed origin port" },
  { key: "arrived", label: "Arrived at US port" },
  { key: "cleared", label: "Cleared US customs" },
  { key: "truck", label: "On truck to your site" },
  { key: "delivered", label: "Delivered & unloaded by forklift" },
  { key: "released", label: "Buyer confirmed · payment released to seller" },
];
export const WAREHOUSE_STEPS = [
  { key: "paid", label: "Payment held in Stonet escrow" },
  { key: "picked", label: "Bundle inspected & picked at warehouse" },
  { key: "truck", label: "On truck to your site" },
  { key: "delivered", label: "Delivered & unloaded by forklift" },
  { key: "released", label: "Buyer confirmed · payment released to seller" },
];

export function orderSteps(o) {
  if (o.mode === "warehouse") return WAREHOUSE_STEPS;
  return ORDER_STEPS.filter((s) => !s.sharedOnly || o.mode === "shared");
}

const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  const [state, setState] = useState(load);
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      // Storage can be unavailable (private mode, sandboxed frames); the
      // session still works, it just isn't remembered.
    }
  }, [state]);

  const upd = (fn) => setState((s) => ({ ...s, ...fn(s) }));
  const containerItems = state.container.items.map((pid) => productById[pid]).filter(Boolean);
  const costs = loadCosts();

  const api = {
    ...state,
    containerItems,

    // ---- account ----
    login(user) {
      upd(() => ({ user }));
    },
    logout() {
      upd(() => ({ user: null }));
    },
    setPref(k, v) {
      upd((s) => ({ prefs: { ...s.prefs, [k]: v } }));
    },

    // ---- container ----
    /** Returns null on success, or a reason the bundle can't go in. */
    canAdd(p, mode = state.container.mode) {
      const c = state.container;
      if (c.items.includes(p.id)) return "Already in your container";
      const items = containerItems;
      if (items.length && (p.warehouseId ? "warehouse" : "ship") !== (items[0].warehouseId ? "warehouse" : "ship")) return "US warehouse stock and overseas bundles are ordered separately";
      if (p.warehouseId) {
        if (items.length && items[0].warehouseId !== p.warehouseId) return "Bundles in one order must come from the same warehouse";
        return null;
      }
      if (items.length && items[0].origin !== p.origin) return `This container loads at ${items[0].origin}; this bundle ships from ${p.origin}`;
      const max = costs.containerBundles;
      if (items.length >= max) return `A container holds ${max} bundles`;
      const lb = items.reduce((s, x) => s + x.weightLb, 0) + p.weightLb;
      if (lb > costs.containerMaxLb) return `Over the ${costs.containerMaxLb.toLocaleString()} lb container weight limit`;
      return null;
    },
    addToContainer(p, mode) {
      const why = api.canAdd(p, mode);
      if (why) return why;
      upd((s) => ({
        container: {
          ...s.container,
          mode: p.warehouseId ? "warehouse" : mode || (s.container.mode === "warehouse" ? "own" : s.container.mode),
          items: [...s.container.items, p.id],
        },
      }));
      return null;
    },
    removeFromContainer(pid) {
      upd((s) => {
        const items = s.container.items.filter((x) => x !== pid);
        return { container: items.length ? { ...s.container, items } : { ...empty.container } };
      });
    },
    setContainer(patch) {
      upd((s) => ({ container: { ...s.container, ...patch } }));
    },
    clearContainer() {
      upd(() => ({ container: { ...empty.container } }));
    },

    // ---- orders ----
    placeOrder(order) {
      const o = { ...order, id: id("ORD"), createdAt: new Date().toISOString(), step: 0, items: state.container.items };
      upd((s) => ({
        orders: [o, ...s.orders],
        container: { ...empty.container },
        sharedTaken: o.sharedId ? { ...s.sharedTaken, [o.sharedId]: (s.sharedTaken[o.sharedId] || 0) + o.items.length } : s.sharedTaken,
      }));
      return o;
    },
    advanceOrder(oid) {
      upd((s) => ({ orders: s.orders.map((o) => (o.id === oid ? { ...o, step: Math.min(o.step + 1, orderSteps(o).length - 1) } : o)) }));
    },

    // ---- video calls ----
    addCall(call) {
      const c = { ...call, id: id("CALL"), createdAt: new Date().toISOString(), status: "Requested" };
      upd((s) => ({ calls: [c, ...s.calls] }));
      return c;
    },
    setCallStatus(cid, status) {
      upd((s) => ({ calls: s.calls.map((c) => (c.id === cid ? { ...c, status } : c)) }));
    },

    // ---- buyer requests ----
    addRfq(rfq) {
      const item = { ...rfq, id: id("RFQ"), createdAt: new Date().toISOString(), status: "Open" };
      upd((s) => ({ rfqs: [item, ...s.rfqs] }));
      return item;
    },
    closeRfq(rid) {
      upd((s) => ({ rfqs: s.rfqs.map((r) => (r.id === rid ? { ...r, status: "Closed" } : r)) }));
    },
    addInquiry(inq) {
      const item = { ...inq, id: id("INQ"), createdAt: new Date().toISOString() };
      upd((s) => ({ inquiries: [item, ...s.inquiries] }));
      return item;
    },
    toggleSaved(pid) {
      upd((s) => ({ saved: s.saved.includes(pid) ? s.saved.filter((x) => x !== pid) : [pid, ...s.saved] }));
    },
    isSaved: (pid) => state.saved.includes(pid),
    addViewed(pid) {
      setState((s) => (s.viewed?.[0] === pid ? s : { ...s, viewed: [pid, ...(s.viewed || []).filter((x) => x !== pid)].slice(0, 20) }));
    },

    // ---- seller ----
    addListing(l) {
      const item = { ...l, id: id("LST"), createdAt: new Date().toISOString(), status: "Awaiting inspection" };
      upd((s) => ({ listings: [item, ...s.listings] }));
      return item;
    },
    removeListing(lid) {
      upd((s) => ({ listings: s.listings.filter((x) => x.id !== lid) }));
    },
    addConsignment(c) {
      const item = { ...c, id: id("CSG"), createdAt: new Date().toISOString(), status: "Requested" };
      upd((s) => ({ consignments: [item, ...s.consignments] }));
      return item;
    },
    setSellerPlan(plan) {
      upd(() => ({ sellerPlan: plan }));
    },
  };

  return <StoreContext.Provider value={api}>{children}</StoreContext.Provider>;
}

export const useStore = () => useContext(StoreContext);
