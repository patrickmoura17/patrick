import { createContext, useContext, useEffect, useState } from "react";

// Buyer activity (requests for quotation, inquiries, saved products) is kept
// in this browser's localStorage; the prototype has no server.
const KEY = "stonet:v1";
const empty = { rfqs: [], inquiries: [], saved: [] };

function load() {
  try {
    return { ...empty, ...JSON.parse(localStorage.getItem(KEY) || "{}") };
  } catch {
    return empty;
  }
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

  const api = {
    ...state,
    addRfq(rfq) {
      const item = { ...rfq, id: "RFQ-" + Date.now().toString(36).toUpperCase(), createdAt: new Date().toISOString(), status: "Open" };
      setState((s) => ({ ...s, rfqs: [item, ...s.rfqs] }));
      return item;
    },
    closeRfq(id) {
      setState((s) => ({ ...s, rfqs: s.rfqs.map((r) => (r.id === id ? { ...r, status: "Closed" } : r)) }));
    },
    addInquiry(inq) {
      const item = { ...inq, id: "INQ-" + Date.now().toString(36).toUpperCase(), createdAt: new Date().toISOString() };
      setState((s) => ({ ...s, inquiries: [item, ...s.inquiries] }));
      return item;
    },
    toggleSaved(productId) {
      setState((s) => ({
        ...s,
        saved: s.saved.includes(productId) ? s.saved.filter((x) => x !== productId) : [productId, ...s.saved],
      }));
    },
    isSaved: (productId) => state.saved.includes(productId),
  };

  return <StoreContext.Provider value={api}>{children}</StoreContext.Provider>;
}

export const useStore = () => useContext(StoreContext);
