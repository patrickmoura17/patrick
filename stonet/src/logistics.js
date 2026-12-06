// Stonet cost engine: turns a supplier's FOB price into a delivered price for
// a buyer, and holds the ports, warehouses, lanes and shared-container
// schedule. Every rate here is a PLACEHOLDER to be replaced with real
// forwarder, customs-broker and trucking quotes; the Cost settings page
// (/settings) lets you override them in the browser.

// ---------- Ports & warehouses ----------

export const usPorts = [
  { id: "HOU", name: "Houston, TX", coast: "gulf", lat: 29.73, lon: -95.27 },
  { id: "LAX", name: "Los Angeles / Long Beach, CA", coast: "west", lat: 33.75, lon: -118.22 },
  { id: "NYNJ", name: "New York / New Jersey", coast: "east", lat: 40.67, lon: -74.15 },
  { id: "MIA", name: "Miami, FL", coast: "east", lat: 25.77, lon: -80.17 },
  { id: "SAV", name: "Savannah, GA", coast: "east", lat: 32.08, lon: -81.09 },
  { id: "CHS", name: "Charleston, SC", coast: "east", lat: 32.78, lon: -79.92 },
  { id: "BAL", name: "Baltimore, MD", coast: "east", lat: 39.26, lon: -76.58 },
  { id: "ORF", name: "Norfolk, VA", coast: "east", lat: 36.9, lon: -76.33 },
  { id: "SEA", name: "Seattle / Tacoma, WA", coast: "west", lat: 47.27, lon: -122.41 },
  { id: "OAK", name: "Oakland, CA", coast: "west", lat: 37.8, lon: -122.32 },
];

export const warehouses = [
  { id: "WH-NJ", name: "New York / New Jersey", city: "Newark, NJ", lat: 40.72, lon: -74.17, port: "NYNJ" },
  { id: "WH-HOU", name: "Houston", city: "Houston, TX", lat: 29.76, lon: -95.36, port: "HOU" },
  { id: "WH-KC", name: "Kansas City", city: "Kansas City, MO", lat: 39.1, lon: -94.58, port: null },
  { id: "WH-SF", name: "San Francisco Bay", city: "Oakland, CA", lat: 37.8, lon: -122.27, port: "OAK" },
];

export const originPorts = [
  { id: "VIX", name: "Vitória", country: "Brazil", region: "brazil" },
  { id: "XMN", name: "Xiamen", country: "China", region: "china" },
  { id: "SPE", name: "La Spezia (Carrara)", country: "Italy", region: "med" },
  { id: "SKG", name: "Thessaloniki", country: "Greece", region: "med" },
  { id: "VLC", name: "Valencia", country: "Spain", region: "med" },
  { id: "LIS", name: "Lisbon", country: "Portugal", region: "med" },
  { id: "IZM", name: "Izmir", country: "Turkey", region: "emed" },
  { id: "ALY", name: "Alexandria", country: "Egypt", region: "emed" },
  { id: "MAA", name: "Chennai", country: "India", region: "india" },
  { id: "MUN", name: "Mundra", country: "India", region: "india" },
  { id: "KHI", name: "Karachi", country: "Pakistan", region: "india" },
  { id: "CND", name: "Constanța (for Ukraine)", country: "Ukraine", region: "blacksea" },
];

export const portById = Object.fromEntries(usPorts.map((p) => [p.id, p]));
export const warehouseById = Object.fromEntries(warehouses.map((w) => [w.id, w]));
export const originById = Object.fromEntries(originPorts.map((p) => [p.id, p]));

// ---------- Default cost assumptions (placeholders) ----------

export const defaultCosts = {
  // Ocean freight for one 20' container, origin region → US coast, USD
  freight: {
    brazil: { east: 3200, gulf: 3400, west: 5200 },
    china: { east: 4400, gulf: 4600, west: 2600 },
    med: { east: 3000, gulf: 3600, west: 4800 },
    emed: { east: 3400, gulf: 4000, west: 5200 },
    india: { east: 3800, gulf: 4300, west: 3900 },
    blacksea: { east: 3600, gulf: 4100, west: 5300 },
  },
  transitDays: {
    brazil: { east: 18, gulf: 21, west: 32 },
    china: { east: 38, gulf: 36, west: 18 },
    med: { east: 14, gulf: 20, west: 30 },
    emed: { east: 20, gulf: 25, west: 34 },
    india: { east: 30, gulf: 33, west: 30 },
    blacksea: { east: 24, gulf: 28, west: 38 },
  },
  // Estimated total US duty + additional tariffs by country of origin, % of goods value.
  // PLACEHOLDERS ONLY: tariffs change often; confirm with a licensed customs broker.
  dutyPct: { Brazil: 10, China: 35, Italy: 10, Greece: 10, Spain: 10, Portugal: 10, Turkey: 10, Egypt: 10, India: 10, Pakistan: 10, Ukraine: 10 },
  insurancePct: 0.35, // of goods + freight
  mpfPct: 0.3464, // Merchandise Processing Fee (verify current rate, min and max)
  mpfMin: 33,
  mpfMax: 650,
  hmfPct: 0.125, // Harbor Maintenance Fee
  containerFixed: {
    customsBroker: 275,
    isfFiling: 35,
    portAndDrayage: 650, // terminal handling + drayage to Stonet cross-dock
    slabInspection: 250, // pre-shipment slab inspection at origin
    loadingInspection: 150, // container loading inspection
  },
  sharedConsolidationPerBundle: 120,
  containerBundles: 6,
  containerMaxLb: 44000,
  // Truck + forklift delivery (no warehouse needed): truck goes state to state
  truckPerMileFull: 3.0, // whole container load on one truck
  truckPerMileBundle: 0.75, // one bundle on a shared route truck
  forkliftPerStop: 200,
  inlineMinPerBundle: 350,
  roadFactor: 1.25, // straight-line miles → road miles
  // Stonet fees
  buyerFeePct: 2, // buyer service fee on goods value (set 0 for none)
  sharedDepositPct: 10, // deposit that holds a shared-container slot
  sellerPlans: {
    free: { name: "Free", priceYear: 0, commissionPct: 5, warehouseBundles: 0, placement: "Standard" },
    partner: { name: "Partner", priceYear: 3600, commissionPct: 3.5, warehouseBundles: 6, placement: "Priority" },
    premium: { name: "Premium", priceYear: 9600, commissionPct: 2.5, warehouseBundles: 20, placement: "Top placement + homepage" },
  },
  distributorMarkupPct: 40, // used only for the "vs. local distributor" comparison (plan says 30–50%)
};

const SETTINGS_KEY = "stonet:costs:v1";

function merge(base, over) {
  if (!over || typeof over !== "object") return base;
  const out = Array.isArray(base) ? [...base] : { ...base };
  for (const k of Object.keys(over)) {
    out[k] = base && typeof base[k] === "object" && !Array.isArray(base[k]) ? merge(base[k], over[k]) : over[k];
  }
  return out;
}

export function loadCosts() {
  try {
    return merge(defaultCosts, JSON.parse(localStorage.getItem(SETTINGS_KEY) || "{}"));
  } catch {
    return defaultCosts;
  }
}

export function saveCosts(c) {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(c));
  } catch {
    /* settings just won't persist */
  }
}

// ---------- US states (approximate population centres) ----------

export const states = [
  ["AL", "Alabama", 33.0, -86.8], ["AZ", "Arizona", 33.4, -111.9], ["AR", "Arkansas", 34.9, -92.4], ["CA", "California", 35.5, -119.4],
  ["CO", "Colorado", 39.6, -105.0], ["CT", "Connecticut", 41.6, -72.7], ["DE", "Delaware", 39.4, -75.6], ["DC", "District of Columbia", 38.9, -77.0],
  ["FL", "Florida", 27.8, -81.7], ["GA", "Georgia", 33.5, -84.0], ["ID", "Idaho", 43.6, -116.3], ["IL", "Illinois", 41.3, -88.4],
  ["IN", "Indiana", 39.9, -86.3], ["IA", "Iowa", 41.9, -93.0], ["KS", "Kansas", 38.4, -96.9], ["KY", "Kentucky", 37.8, -85.3],
  ["LA", "Louisiana", 30.7, -91.5], ["ME", "Maine", 44.3, -69.8], ["MD", "Maryland", 39.1, -76.8], ["MA", "Massachusetts", 42.3, -71.4],
  ["MI", "Michigan", 42.8, -84.2], ["MN", "Minnesota", 45.2, -93.6], ["MS", "Mississippi", 32.5, -89.7], ["MO", "Missouri", 38.4, -92.3],
  ["MT", "Montana", 46.4, -110.6], ["NE", "Nebraska", 41.0, -97.0], ["NV", "Nevada", 36.6, -115.4], ["NH", "New Hampshire", 43.0, -71.5],
  ["NJ", "New Jersey", 40.4, -74.5], ["NM", "New Mexico", 34.8, -106.4], ["NY", "New York", 41.5, -74.4], ["NC", "North Carolina", 35.6, -79.4],
  ["ND", "North Dakota", 47.4, -99.3], ["OH", "Ohio", 40.5, -82.7], ["OK", "Oklahoma", 35.6, -97.0], ["OR", "Oregon", 44.7, -122.8],
  ["PA", "Pennsylvania", 40.5, -76.9], ["RI", "Rhode Island", 41.8, -71.4], ["SC", "South Carolina", 34.0, -81.0], ["SD", "South Dakota", 43.9, -98.0],
  ["TN", "Tennessee", 35.8, -86.4], ["TX", "Texas", 31.1, -97.3], ["UT", "Utah", 40.5, -111.9], ["VT", "Vermont", 44.1, -72.7],
  ["VA", "Virginia", 37.8, -77.8], ["WA", "Washington", 47.4, -122.0], ["WV", "West Virginia", 38.6, -80.9], ["WI", "Wisconsin", 43.7, -88.8],
  ["WY", "Wyoming", 42.5, -107.0],
].map(([id, name, lat, lon]) => ({ id, name, lat, lon }));
export const stateById = Object.fromEntries(states.map((s) => [s.id, s]));

export function miles(a, b, roadFactor = 1.25) {
  const R = 3958.8;
  const toRad = (d) => (d * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLon = toRad(b.lon - a.lon);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLon / 2) ** 2;
  return Math.round(2 * R * Math.asin(Math.sqrt(h)) * roadFactor);
}

// ---------- Landed cost ----------

const round = (n) => Math.round(n);

function inland(c, from, stateId, bundles, fullTruck) {
  const st = stateById[stateId];
  const mi = miles(from, st, c.roadFactor);
  const cost = fullTruck
    ? mi * c.truckPerMileFull + c.forkliftPerStop
    : Math.max(c.inlineMinPerBundle * bundles, mi * c.truckPerMileBundle * bundles + c.forkliftPerStop);
  return { miles: mi, cost: round(cost), days: Math.max(1, Math.ceil(mi / 500)) };
}

/**
 * Delivered cost for a set of bundles.
 * mode: "own" (whole container), "shared" (slots on a shared container),
 *       "warehouse" (consigned stock already in a US warehouse).
 * items: [{ bundle, qty? }] — each bundle has fobTotal, sqft, weightLb, origin, country, warehouseId, cfr
 */
export function landedCost({ items, mode, portId, stateId, costs }) {
  const c = costs || loadCosts();
  const bundles = items.length;
  const sqft = items.reduce((s, x) => s + x.sqft, 0);
  const goods = items.reduce((s, x) => s + x.priceTotal, 0);
  const lines = [];
  const add = (label, amount, note) => lines.push({ label, amount: round(amount), note });
  let days = 0;

  add("Material (supplier price)", goods, mode === "warehouse" ? "US warehouse price, duties paid" : items.some((x) => x.cfr) ? "CFR: freight paid by supplier" : "FOB origin port");

  if (mode === "warehouse") {
    const wh = warehouseById[items[0].warehouseId];
    const t = inland(c, wh, stateId, bundles, false);
    add("Truck + forklift delivery", t.cost, `${t.miles.toLocaleString()} mi from ${wh.city}`);
    days = 2 + t.days;
  } else {
    const origin = originById[items[0].origin];
    const port = portById[portId];
    const lane = c.freight[origin.region][port.coast];
    // A shared slot pays the larger of its slot share and its weight share
    const lb = items.reduce((s, x) => s + (x.weightLb || 0), 0);
    const share = mode === "shared" ? Math.min(1, Math.max(bundles / c.containerBundles, lb / c.containerMaxLb)) : 1;
    const cfr = items.every((x) => x.cfr);
    const freight = cfr ? 0 : lane * share;
    add("Ocean freight", freight, cfr ? "included by supplier (CFR)" : `${origin.name} → ${port.name}${mode === "shared" ? `, ${Math.round(share * 100)}% of a container (slots or weight)` : ", 20' container"}`);
    add("Cargo insurance", ((goods + freight) * c.insurancePct) / 100, `${c.insurancePct}% of goods + freight`);
    const dutyPct = c.dutyPct[origin.country] ?? 10;
    add("US duties & tariffs (estimate)", (goods * dutyPct) / 100, `${dutyPct}% placeholder for ${origin.country}`);
    const mpf = Math.min(c.mpfMax, Math.max(c.mpfMin, (goods * c.mpfPct) / 100)) * share;
    add("Customs fees (MPF + HMF)", mpf + (goods * c.hmfPct) / 100, "US Customs processing & harbor fees");
    const f = c.containerFixed;
    add("Broker, ISF, port & drayage", (f.customsBroker + f.isfFiling + f.portAndDrayage) * share, mode === "shared" ? "your share of the container" : "per container");
    add("Slab + loading inspection", (f.slabInspection + f.loadingInspection) * share, "Stonet inspectors at origin");
    if (mode === "shared") add("Shared-container consolidation", c.sharedConsolidationPerBundle * bundles, "per bundle");
    const t = inland(c, port, stateId, bundles, mode === "own");
    add("Truck + forklift delivery", t.cost, `${t.miles.toLocaleString()} mi from ${port.name}`);
    days = 7 + c.transitDays[origin.region][port.coast] + 4 + t.days; // loading + sailing + clearance + truck
  }

  add("Stonet buyer fee", (goods * c.buyerFeePct) / 100, `${c.buyerFeePct}% of material; covers escrow & delivery guarantee`);
  const total = lines.reduce((s, l) => s + l.amount, 0);
  return { lines, total, goods, sqft, perSqft: sqft ? total / sqft : 0, days, distributorEstimate: round(total * (1 + c.distributorMarkupPct / 100)) };
}

/** Rank every US port for a container from one origin to one state. */
export function rankPorts({ items, mode, stateId, costs }) {
  return usPorts
    .map((p) => ({ port: p, ...landedCost({ items, mode, portId: p.id, stateId, costs }) }))
    .sort((a, b) => a.total - b.total);
}

// ---------- Shared container schedule ----------

const sharedLanes = [
  ["VIX", "HOU"], ["VIX", "NYNJ"], ["VIX", "MIA"], ["XMN", "LAX"], ["XMN", "HOU"], ["SPE", "NYNJ"], ["SPE", "HOU"],
  ["MAA", "NYNJ"], ["MAA", "HOU"], ["MUN", "NYNJ"], ["IZM", "NYNJ"], ["SKG", "NYNJ"], ["VLC", "MIA"], ["CND", "NYNJ"],
];

export const ymd = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

function startOfWeek(d) {
  const x = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  x.setDate(x.getDate() - x.getDay() + 1);
  return x;
}

export function sharedContainers(today = new Date()) {
  const base = startOfWeek(today);
  const list = [];
  sharedLanes.forEach(([o, p], i) => {
    for (let k = 0; k < 2; k++) {
      const depart = new Date(base);
      depart.setDate(base.getDate() + 14 + ((i * 3) % 12) + k * 21);
      const cutoff = new Date(depart);
      cutoff.setDate(depart.getDate() - 10);
      const filled = (i * 7 + k * 5) % 5; // 0–4 slots already taken by other buyers
      list.push({ id: `SC-${o}-${p}-${k + 1}`, origin: o, port: p, depart: ymd(depart), cutoff: ymd(cutoff), filled });
    }
  });
  return list.sort((a, b) => a.depart.localeCompare(b.depart));
}

/** Quick delivered estimate for one bundle to a state (cheapest port, shared container). */
export function deliveredEstimate(p, stateId, costs) {
  const c = costs || loadCosts();
  if (p.warehouseId) {
    const r = landedCost({ items: [p], mode: "warehouse", stateId, costs: c });
    return { ...r, via: warehouseById[p.warehouseId].name };
  }
  const best = rankPorts({ items: [p], mode: "shared", stateId, costs: c })[0];
  return { ...best, via: best.port.name };
}
