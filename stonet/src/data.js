// Sample catalogue for the Stonet prototype. Every supplier, rating and price
// here is invented for demonstration; stone names are generic trade names.

export const categories = [
  { id: "marble", name: "Marble", blurb: "Classic veined stone for floors, walls and vanities" },
  { id: "granite", name: "Granite", blurb: "Hard-wearing igneous stone for kitchens and exteriors" },
  { id: "quartzite", name: "Quartzite", blurb: "Marble looks with granite-like hardness" },
  { id: "quartz", name: "Engineered Quartz", blurb: "Consistent, non-porous surfaces" },
  { id: "travertine", name: "Travertine", blurb: "Warm, porous stone for pavers and cladding" },
  { id: "limestone", name: "Limestone", blurb: "Soft, even tones for facades and floors" },
  { id: "onyx", name: "Onyx", blurb: "Translucent statement stone, backlit features" },
  { id: "slate", name: "Slate", blurb: "Split-face roofing, flooring and wall stone" },
  { id: "sintered", name: "Sintered Stone", blurb: "Ultra-compact porcelain slabs, heat-proof" },
];

// palette: base colour, vein colour, vein frequency (x, y), vein strength
export const varieties = [
  { id: "calacatta-gold", name: "Calacatta Gold", cat: "marble", base: "#f4f1ea", vein: "#b8954f", freq: [0.003, 0.018], strength: 0.75 },
  { id: "carrara-white", name: "Carrara White", cat: "marble", base: "#eceeee", vein: "#8f979c", freq: [0.006, 0.03], strength: 0.45 },
  { id: "statuario", name: "Statuario", cat: "marble", base: "#f7f7f5", vein: "#5f6468", freq: [0.003, 0.012], strength: 0.8 },
  { id: "nero-marquina", name: "Nero Marquina", cat: "marble", base: "#1b1c1e", vein: "#e6e4df", freq: [0.005, 0.022], strength: 0.7 },
  { id: "emperador-dark", name: "Emperador Dark", cat: "marble", base: "#4a3427", vein: "#c9a888", freq: [0.008, 0.03], strength: 0.6 },
  { id: "crema-marfil", name: "Crema Marfil", cat: "marble", base: "#e8d9bd", vein: "#c7ad84", freq: [0.01, 0.04], strength: 0.4 },
  { id: "volakas", name: "Volakas White", cat: "marble", base: "#f2f2ef", vein: "#9aa0a3", freq: [0.004, 0.02], strength: 0.55 },
  { id: "absolute-black", name: "Absolute Black", cat: "granite", base: "#151515", vein: "#2b2b2b", freq: [0.08, 0.08], strength: 0.4, speckle: true },
  { id: "kashmir-white", name: "Kashmir White", cat: "granite", base: "#e7e2dc", vein: "#8b6f6a", freq: [0.07, 0.07], strength: 0.55, speckle: true },
  { id: "black-galaxy", name: "Black Galaxy", cat: "granite", base: "#1d1c1a", vein: "#c9a65b", freq: [0.12, 0.12], strength: 0.5, speckle: true },
  { id: "blue-bahia", name: "Blue Bahia", cat: "granite", base: "#2c5d8f", vein: "#d9dde2", freq: [0.03, 0.05], strength: 0.6, speckle: true },
  { id: "verde-ubatuba", name: "Verde Ubatuba", cat: "granite", base: "#1f2a22", vein: "#6f7d55", freq: [0.09, 0.09], strength: 0.55, speckle: true },
  { id: "taj-mahal", name: "Taj Mahal", cat: "quartzite", base: "#efe6d6", vein: "#c2a074", freq: [0.004, 0.016], strength: 0.5 },
  { id: "fantasy-brown", name: "Fantasy Brown", cat: "quartzite", base: "#cfc8bf", vein: "#6e5a4a", freq: [0.006, 0.03], strength: 0.75 },
  { id: "patagonia", name: "Patagonia", cat: "quartzite", base: "#e9e3d6", vein: "#5d4a3a", freq: [0.02, 0.03], strength: 0.8, speckle: true },
  { id: "quartz-snow", name: "Snow Veined Quartz", cat: "quartz", base: "#f9f9f8", vein: "#b5b9bc", freq: [0.002, 0.012], strength: 0.45 },
  { id: "quartz-concrete", name: "Concrete Grey Quartz", cat: "quartz", base: "#9fa1a1", vein: "#7d8080", freq: [0.05, 0.05], strength: 0.3 },
  { id: "travertine-classico", name: "Classic Travertine", cat: "travertine", base: "#dccbb0", vein: "#b89f7a", freq: [0.002, 0.06], strength: 0.55 },
  { id: "silver-travertine", name: "Silver Travertine", cat: "travertine", base: "#c9c6bf", vein: "#8e8a82", freq: [0.002, 0.07], strength: 0.55 },
  { id: "jerusalem-gold", name: "Jerusalem Gold", cat: "limestone", base: "#e3cfa3", vein: "#cdb07a", freq: [0.02, 0.03], strength: 0.3 },
  { id: "moleanos-blue", name: "Moleanos Blue", cat: "limestone", base: "#b7b8ae", vein: "#8b8d83", freq: [0.015, 0.04], strength: 0.35 },
  { id: "honey-onyx", name: "Honey Onyx", cat: "onyx", base: "#e9b25f", vein: "#fff0cf", freq: [0.004, 0.025], strength: 0.75 },
  { id: "green-onyx", name: "Green Onyx", cat: "onyx", base: "#8fae6e", vein: "#e7f0d2", freq: [0.005, 0.03], strength: 0.7 },
  { id: "charcoal-slate", name: "Charcoal Slate", cat: "slate", base: "#3d4246", vein: "#565c61", freq: [0.002, 0.09], strength: 0.4 },
  { id: "rustic-slate", name: "Rustic Multicolour Slate", cat: "slate", base: "#6b5a49", vein: "#a17a4c", freq: [0.004, 0.06], strength: 0.6 },
  { id: "sintered-calacatta", name: "Sintered Calacatta", cat: "sintered", base: "#f6f5f2", vein: "#a68a5c", freq: [0.003, 0.014], strength: 0.6 },
  { id: "volyn-labradorite", name: "Blue Labradorite", cat: "granite", base: "#2b3138", vein: "#5f8fb5", freq: [0.03, 0.04], strength: 0.65, speckle: true },
  { id: "ukraine-red", name: "Ukrainian Red", cat: "granite", base: "#8a4a3c", vein: "#2d1f1b", freq: [0.09, 0.09], strength: 0.5, speckle: true },
  { id: "sintered-pietra", name: "Sintered Pietra Grey", cat: "sintered", base: "#5d5f61", vein: "#d6d7d6", freq: [0.006, 0.02], strength: 0.55 },
];

// originPort: where the supplier loads containers (see logistics.js)
export const suppliers = [
  { id: "apuan-marmi", name: "Apuan Marmi Group", country: "Italy", flag: "🇮🇹", city: "Carrara, Tuscany", originPort: "SPE", type: "Quarry & factory", since: 1978, verified: true, responseHours: 6, responseRate: 97, rating: 4.9, reviews: 312, employees: "200–500", certs: ["CE", "ISO 9001", "ISO 14001"], plan: "premium", about: "Family-run quarry group extracting white and gold-veined marble in the Apuan Alps, with an on-site block cutting and slab polishing line.", varieties: ["calacatta-gold", "carrara-white", "statuario"] },
  { id: "serra-granitos", name: "Serra Granitos", country: "Brazil", flag: "🇧🇷", city: "Cachoeiro de Itapemirim", originPort: "VIX", type: "Quarry & factory", since: 1995, verified: true, responseHours: 10, responseRate: 93, rating: 4.7, reviews: 188, employees: "100–200", certs: ["CE", "ISO 9001"], plan: "partner", about: "Exporter of exotic granites and quartzites, shipping polished and leathered slabs to over 40 countries.", varieties: ["blue-bahia", "verde-ubatuba", "taj-mahal", "patagonia"] },
  { id: "deccan-stoneworks", name: "Deccan Stoneworks", country: "India", flag: "🇮🇳", city: "Hyderabad, Telangana", originPort: "MAA", type: "Quarry & factory", since: 2003, verified: true, responseHours: 4, responseRate: 98, rating: 4.6, reviews: 421, employees: "500+", certs: ["ISO 9001", "NSF/ANSI 51"], plan: "premium", about: "Large-volume granite producer with gang-saw and resin lines, shipping polished slabs from Chennai.", varieties: ["absolute-black", "kashmir-white", "black-galaxy", "fantasy-brown"] },
  { id: "anatolia-stone", name: "Anatolia Stone Co.", country: "Turkey", flag: "🇹🇷", city: "Denizli", originPort: "IZM", type: "Quarry & factory", since: 1989, verified: true, responseHours: 8, responseRate: 95, rating: 4.8, reviews: 256, employees: "200–500", certs: ["CE", "ISO 9001", "ISO 14001"], plan: "partner", about: "Travertine and marble specialists with three quarries, offering vein-cut and cross-cut slabs.", varieties: ["travertine-classico", "silver-travertine", "emperador-dark", "volakas"] },
  { id: "rockline-fujian", name: "Rockline Surfaces", country: "China", flag: "🇨🇳", city: "Xiamen, Fujian", originPort: "XMN", type: "Manufacturer", since: 2008, verified: true, responseHours: 2, responseRate: 99, rating: 4.5, reviews: 674, employees: "500+", certs: ["CE", "ISO 9001", "Greenguard"], plan: "free", about: "Engineered quartz and sintered stone producer with automated jumbo-slab lines.", varieties: ["quartz-snow", "quartz-concrete", "sintered-calacatta", "sintered-pietra"] },
  { id: "levante-piedra", name: "Levante Piedra", country: "Spain", flag: "🇪🇸", city: "Novelda, Alicante", originPort: "VLC", type: "Factory", since: 1984, verified: true, responseHours: 12, responseRate: 90, rating: 4.7, reviews: 143, employees: "50–100", certs: ["CE", "ISO 9001"], plan: "free", about: "Processor of Spanish cream and black marbles, from rough blocks to polished slabs.", varieties: ["crema-marfil", "nero-marquina", "emperador-dark"] },
  { id: "lusitania-pedras", name: "Lusitânia Pedras", country: "Portugal", flag: "🇵🇹", city: "Pêro Pinheiro", originPort: "LIS", type: "Quarry & factory", since: 1972, verified: false, responseHours: 18, responseRate: 86, rating: 4.4, reviews: 67, employees: "20–50", certs: ["CE"], plan: "free", about: "Limestone quarry and workshop producing slabs for facades, steps and interiors.", varieties: ["moleanos-blue", "jerusalem-gold"] },
  { id: "nile-quarries", name: "Nile Quarries", country: "Egypt", flag: "🇪🇬", city: "Shaq al-Thoban, Cairo", originPort: "ALY", type: "Trading company", since: 2011, verified: true, responseHours: 9, responseRate: 91, rating: 4.3, reviews: 98, employees: "50–100", certs: ["ISO 9001"], plan: "free", about: "Trading house for Middle Eastern limestones and marbles, consolidating containers from partner quarries.", varieties: ["jerusalem-gold", "crema-marfil", "silver-travertine"] },
  { id: "thessaly-marble", name: "Thessaly Marble Works", country: "Greece", flag: "🇬🇷", city: "Drama, Macedonia", originPort: "SKG", type: "Quarry & factory", since: 1991, verified: true, responseHours: 14, responseRate: 89, rating: 4.8, reviews: 121, employees: "100–200", certs: ["CE", "ISO 9001"], plan: "partner", about: "Producer of Greek white marbles, known for book-matched slab sets for luxury residential projects.", varieties: ["volakas", "statuario", "carrara-white"] },
  { id: "karakoram-onyx", name: "Karakoram Onyx", country: "Pakistan", flag: "🇵🇰", city: "Karachi", originPort: "KHI", type: "Manufacturer", since: 2006, verified: true, responseHours: 11, responseRate: 88, rating: 4.5, reviews: 74, employees: "50–100", certs: ["ISO 9001"], plan: "free", about: "Onyx slab workshop producing book-matched and backlit-ready slabs.", varieties: ["honey-onyx", "green-onyx"] },
  { id: "highland-slate", name: "Highland Stone Co.", country: "India", flag: "🇮🇳", city: "Kota, Rajasthan", originPort: "MUN", type: "Quarry & factory", since: 1999, verified: false, responseHours: 20, responseRate: 84, rating: 4.2, reviews: 55, employees: "20–50", certs: ["CE"], plan: "free", about: "Slate and quartzite slabs from Rajasthan, shipped through Mundra.", varieties: ["charcoal-slate", "rustic-slate", "fantasy-brown"] },
  { id: "volyn-granite", name: "Volyn Granite", country: "Ukraine", flag: "🇺🇦", city: "Zhytomyr", originPort: "CND", type: "Quarry & factory", since: 2001, verified: true, responseHours: 12, responseRate: 90, rating: 4.6, reviews: 61, employees: "100–200", certs: ["CE", "ISO 9001"], plan: "partner", about: "Ukrainian granite and labradorite quarries; containers routed by rail and truck to Constanța.", varieties: ["volyn-labradorite", "absolute-black", "ukraine-red"] },
];

// Typical slab sizes (inches) and weight per sq ft by thickness
const slabSize = {
  marble: [120, 72], granite: [118, 74], quartzite: [124, 76], quartz: [126, 63], travertine: [110, 65],
  limestone: [112, 66], onyx: [104, 60], slate: [108, 60], sintered: [126, 63],
};
const lbPerSqft = { "2 cm": 12, "3 cm": 18 };

const finishesByCat = {
  marble: ["Polished", "Honed", "Brushed"],
  granite: ["Polished", "Leathered", "Flamed"],
  quartzite: ["Polished", "Leathered", "Honed"],
  quartz: ["Polished", "Matte"],
  travertine: ["Filled & honed", "Unfilled"],
  limestone: ["Honed", "Sandblasted"],
  onyx: ["Polished", "Backlit-ready"],
  slate: ["Natural cleft", "Honed"],
  sintered: ["Polished", "Matte"],
};

const grades = ["Premium", "First choice", "Standard", "Commercial"];

// FOB price per sq ft by category (placeholder market levels)
const catPrice = { marble: 11, granite: 6.5, quartzite: 15, quartz: 8, travertine: 5.5, limestone: 6, onyx: 24, slate: 4.5, sintered: 9.5 };

// Small deterministic PRNG so the catalogue is the same on every load.
function rng(seed) {
  let s = 0;
  for (const c of seed) s = (s * 31 + c.charCodeAt(0)) >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const varietyById = Object.fromEntries(varieties.map((v) => [v.id, v]));
export const supplierById = Object.fromEntries(suppliers.map((s) => [s.id, s]));
export const categoryById = Object.fromEntries(categories.map((c) => [c.id, c]));

// Warehouses that hold consigned stock (see logistics.js)
const consignTo = { "apuan-marmi": "WH-NJ", "serra-granitos": "WH-HOU", "deccan-stoneworks": "WH-KC", "rockline-fujian": "WH-SF", "thessaly-marble": "WH-NJ", "volyn-granite": "WH-NJ" };

// Every listing is one bundle of slabs from one block: bundles are the only unit sold.
function buildProducts() {
  const out = [];
  for (const sup of suppliers) {
    for (const vid of sup.varieties) {
      const v = varietyById[vid];
      const r = rng(sup.id + vid);
      const count = 1 + Math.floor(r() * 3); // 1–3 bundles per stone per supplier
      const block = 10000 + Math.floor(r() * 2000);
      for (let n = 0; n < count; n++) {
        const finishes = finishesByCat[v.cat];
        const finish = finishes[Math.floor(r() * finishes.length)];
        const thickness = v.cat === "slate" || v.cat === "sintered" ? "2 cm" : r() > 0.45 ? "3 cm" : "2 cm";
        const [w0, h0] = slabSize[v.cat];
        const w = w0 + Math.round((r() - 0.5) * 8);
        const h = h0 + Math.round((r() - 0.5) * 6);
        const slabs = 5 + Math.floor(r() * 5); // 5–9 slabs
        // Each slab is measured: lengths and heights vary a little within a bundle
        const rs = rng(`${sup.id}${vid}${n}slabs`);
        const slabList = Array.from({ length: slabs }, (_, k) => {
          const L = Math.round((w + (rs() - 0.5) * 10) * 100) / 100;
          const H = Math.round((h + (rs() - 0.5) * 5) * 100) / 100;
          return { no: k + 1, L, H, sqft: Math.round(((L * H) / 144) * 1000) / 1000 };
        });
        const sqftExact = slabList.reduce((t, x) => t + x.sqft, 0);
        const sqft = Math.round(sqftExact);
        const weightLb = sqft * lbPerSqft[thickness];
        const grade = grades[Math.floor(r() * grades.length)];
        const gradeAdj = { Premium: 1.25, "First choice": 1.08, Standard: 1, Commercial: 0.85 }[grade];
        const listPerSqft = Math.round(catPrice[v.cat] * gradeAdj * (thickness === "3 cm" ? 1.2 : 1) * (0.8 + r() * 0.4) * 100) / 100;
        const salePct = r() > 0.82 ? [5, 10, 15][Math.floor(r() * 3)] : 0;
        const consigned = consignTo[sup.id] && r() > 0.6;
        // Consigned stock is already imported (CFR, duties paid): the seller lists a US price
        const basePerSqft = consigned ? Math.round(listPerSqft * 1.45 * 100) / 100 : listPerSqft;
        const perSqft = Math.round(basePerSqft * (1 - salePct / 100) * 100) / 100;
        out.push({
          id: `${sup.id}--${vid}--${n + 1}`,
          title: `${v.name} ${finish} ${categoryById[v.cat].name}`,
          varietyId: vid,
          cat: v.cat,
          supplierId: sup.id,
          country: sup.country,
          origin: sup.originPort,
          finish,
          finishes,
          defaultFinish: finish,
          thickness,
          slabSize: `${w}" × ${h}"`,
          slabList,
          sqftExact: Math.round(sqftExact * 1000) / 1000,
          avgL: Math.round((slabList.reduce((t, x) => t + x.L, 0) / slabs) * 1000) / 1000,
          avgH: Math.round((slabList.reduce((t, x) => t + x.H, 0) / slabs) * 1000) / 1000,
          slabs,
          sqft,
          weightLb,
          perSqft,
          wasPerSqft: salePct ? basePerSqft : null,
          priceTotal: Math.round(perSqft * sqft),
          incoterm: consigned ? "US warehouse" : "FOB",
          cfr: !!consigned,
          warehouseId: consigned ? consignTo[sup.id] : null,
          leadDays: consigned ? 3 : 10 + Math.floor(r() * 15),
          sold: Math.round(20 + r() * 400),
          rating: Math.round((4 + r()) * 10) / 10,
          samples: r() > 0.25,
          seed: Math.floor(r() * 1000),
          block,
          bundle: 8000 + Math.floor(r() * 9000),
          grade,
          isNew: r() > 0.72,
          salePct,
        });
      }
    }
  }
  return out;
}

export const products = buildProducts();
export const productById = Object.fromEntries(products.map((p) => [p.id, p]));

export const countries = [...new Set(suppliers.map((s) => s.country))].sort();

export function money(n, cents = false) {
  return "$" + n.toLocaleString("en-US", cents ? { minimumFractionDigits: 2, maximumFractionDigits: 2 } : { maximumFractionDigits: 0 });
}

export function searchProducts({ q = "", cat = "", countries: cs = [], finish = "", verified = false, thickness = "", origin = "", stock = "", priceMax = null, onlyNew = false, onlySale = false, sort = "best" }) {
  const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
  let list = products.filter((p) => {
    const sup = supplierById[p.supplierId];
    const hay = `${p.title} ${sup.name} ${p.country} ${p.origin} ${categoryById[p.cat].name} ${p.bundle} ${p.block}`.toLowerCase();
    if (terms.some((t) => !hay.includes(t))) return false;
    if (cat && p.cat !== cat) return false;
    if (cs.length && !cs.includes(p.country)) return false;
    if (finish && p.finish !== finish) return false;
    if (verified && !sup.verified) return false;
    if (thickness && p.thickness !== thickness) return false;
    if (origin && p.origin !== origin) return false;
    if (stock === "us" && !p.warehouseId) return false;
    if (stock === "origin" && p.warehouseId) return false;
    if (stock && stock.startsWith("WH-") && p.warehouseId !== stock) return false;
    if (priceMax != null && p.perSqft > priceMax) return false;
    if (onlyNew && !p.isNew) return false;
    if (onlySale && !p.salePct) return false;
    return true;
  });
  const by = {
    best: (a, b) => b.sold * b.rating - a.sold * a.rating,
    priceAsc: (a, b) => a.perSqft - b.perSqft,
    priceDesc: (a, b) => b.perSqft - a.perSqft,
    bundleAsc: (a, b) => a.priceTotal - b.priceTotal,
    rating: (a, b) => b.rating - a.rating,
  }[sort];
  if (by) list = [...list].sort(by);
  return list;
}
