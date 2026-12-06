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
  { id: "sintered-pietra", name: "Sintered Pietra Grey", cat: "sintered", base: "#5d5f61", vein: "#d6d7d6", freq: [0.006, 0.02], strength: 0.55 },
];

export const suppliers = [
  { id: "apuan-marmi", name: "Apuan Marmi Group", country: "Italy", flag: "🇮🇹", city: "Carrara, Tuscany", type: "Quarry & factory", since: 1978, verified: true, responseHours: 6, responseRate: 97, rating: 4.9, reviews: 312, employees: "200–500", certs: ["CE", "ISO 9001", "ISO 14001"], about: "Family-run quarry group extracting white and gold-veined marble in the Apuan Alps, with an on-site block cutting and slab polishing line.", varieties: ["calacatta-gold", "carrara-white", "statuario"] },
  { id: "serra-granitos", name: "Serra Granitos", country: "Brazil", flag: "🇧🇷", city: "Cachoeiro de Itapemirim", type: "Quarry & factory", since: 1995, verified: true, responseHours: 10, responseRate: 93, rating: 4.7, reviews: 188, employees: "100–200", certs: ["CE", "ISO 9001"], about: "Exporter of exotic granites and quartzites, shipping polished and leathered slabs to over 40 countries.", varieties: ["blue-bahia", "verde-ubatuba", "taj-mahal", "patagonia"] },
  { id: "deccan-stoneworks", name: "Deccan Stoneworks", country: "India", flag: "🇮🇳", city: "Hyderabad, Telangana", type: "Manufacturer", since: 2003, verified: true, responseHours: 4, responseRate: 98, rating: 4.6, reviews: 421, employees: "500+", certs: ["ISO 9001", "NSF/ANSI 51"], about: "Large-volume granite fabricator producing countertops, vanity tops and cut-to-size projects for hotel developers.", varieties: ["absolute-black", "kashmir-white", "black-galaxy", "fantasy-brown"] },
  { id: "anatolia-stone", name: "Anatolia Stone Co.", country: "Turkey", flag: "🇹🇷", city: "Denizli", type: "Quarry & factory", since: 1989, verified: true, responseHours: 8, responseRate: 95, rating: 4.8, reviews: 256, employees: "200–500", certs: ["CE", "ISO 9001", "ISO 14001"], about: "Travertine and marble specialists with three quarries, offering vein-cut and cross-cut tiles, pavers and pool coping.", varieties: ["travertine-classico", "silver-travertine", "emperador-dark", "volakas"] },
  { id: "rockline-fujian", name: "Rockline Surfaces", country: "China", flag: "🇨🇳", city: "Xiamen, Fujian", type: "Manufacturer", since: 2008, verified: true, responseHours: 2, responseRate: 99, rating: 4.5, reviews: 674, employees: "500+", certs: ["CE", "ISO 9001", "Greenguard"], about: "Engineered quartz and sintered stone producer with automated slab lines and in-house CNC fabrication.", varieties: ["quartz-snow", "quartz-concrete", "sintered-calacatta", "sintered-pietra"] },
  { id: "levante-piedra", name: "Levante Piedra", country: "Spain", flag: "🇪🇸", city: "Novelda, Alicante", type: "Factory", since: 1984, verified: true, responseHours: 12, responseRate: 90, rating: 4.7, reviews: 143, employees: "50–100", certs: ["CE", "ISO 9001"], about: "Processor of Spanish cream and black marbles, from rough blocks to finished tiles and mosaics.", varieties: ["crema-marfil", "nero-marquina", "emperador-dark"] },
  { id: "lusitania-pedras", name: "Lusitânia Pedras", country: "Portugal", flag: "🇵🇹", city: "Pêro Pinheiro", type: "Quarry & factory", since: 1972, verified: false, responseHours: 18, responseRate: 86, rating: 4.4, reviews: 67, employees: "20–50", certs: ["CE"], about: "Limestone quarry and workshop producing facade cladding, steps and sculpted elements.", varieties: ["moleanos-blue", "jerusalem-gold"] },
  { id: "nile-quarries", name: "Nile Quarries", country: "Egypt", flag: "🇪🇬", city: "Shaq al-Thoban, Cairo", type: "Trading company", since: 2011, verified: true, responseHours: 9, responseRate: 91, rating: 4.3, reviews: 98, employees: "50–100", certs: ["ISO 9001"], about: "Trading house for Middle Eastern limestones and marbles, consolidating containers from partner quarries.", varieties: ["jerusalem-gold", "crema-marfil", "silver-travertine"] },
  { id: "thessaly-marble", name: "Thessaly Marble Works", country: "Greece", flag: "🇬🇷", city: "Drama, Macedonia", type: "Quarry & factory", since: 1991, verified: true, responseHours: 14, responseRate: 89, rating: 4.8, reviews: 121, employees: "100–200", certs: ["CE", "ISO 9001"], about: "Producer of Greek white marbles, known for book-matched slab sets for luxury residential projects.", varieties: ["volakas", "statuario", "carrara-white"] },
  { id: "karakoram-onyx", name: "Karakoram Onyx", country: "Pakistan", flag: "🇵🇰", city: "Karachi", type: "Manufacturer", since: 2006, verified: true, responseHours: 11, responseRate: 88, rating: 4.5, reviews: 74, employees: "50–100", certs: ["ISO 9001"], about: "Onyx slab and handicraft workshop producing backlit panels, washbasins and decor items.", varieties: ["honey-onyx", "green-onyx"] },
  { id: "highland-slate", name: "Highland Slate Co.", country: "India", flag: "🇮🇳", city: "Kota, Rajasthan", type: "Quarry & factory", since: 1999, verified: false, responseHours: 20, responseRate: 84, rating: 4.2, reviews: 55, employees: "20–50", certs: ["CE"], about: "Natural slate and sandstone for roofing, flooring and ledger-stone wall panels.", varieties: ["charcoal-slate", "rustic-slate"] },
  { id: "ozark-surfaces", name: "Ozark Surface Supply", country: "United States", flag: "🇺🇸", city: "Dallas, Texas", type: "Distributor", since: 2014, verified: true, responseHours: 5, responseRate: 96, rating: 4.6, reviews: 209, employees: "100–200", certs: ["NSF/ANSI 51", "Greenguard"], about: "Domestic distributor with warehouse stock of quartz, quartzite and granite slabs for fast North American delivery.", varieties: ["quartz-snow", "taj-mahal", "absolute-black", "calacatta-gold"] },
];

const forms = [
  { id: "slab", name: "Slabs", unit: "m²", base: 1, moq: 50, thick: ["2 cm", "3 cm"], lead: [20, 35] },
  { id: "tile", name: "Tiles", unit: "m²", base: 0.7, moq: 100, thick: ["1 cm", "1.2 cm", "2 cm"], lead: [15, 30] },
  { id: "countertop", name: "Countertops", unit: "piece", base: 3.2, moq: 20, thick: ["2 cm", "3 cm"], lead: [25, 40] },
  { id: "vanity", name: "Vanity Tops", unit: "piece", base: 1.4, moq: 30, thick: ["2 cm", "3 cm"], lead: [20, 35] },
  { id: "mosaic", name: "Mosaic Sheets", unit: "m²", base: 1.6, moq: 30, thick: ["1 cm"], lead: [15, 25] },
  { id: "paver", name: "Pavers", unit: "m²", base: 0.6, moq: 200, thick: ["3 cm", "5 cm"], lead: [20, 30] },
];

const finishesByCat = {
  marble: ["Polished", "Honed", "Brushed"],
  granite: ["Polished", "Leathered", "Flamed"],
  quartzite: ["Polished", "Leathered", "Honed"],
  quartz: ["Polished", "Matte"],
  travertine: ["Filled & honed", "Tumbled", "Unfilled"],
  limestone: ["Honed", "Sandblasted", "Bush-hammered"],
  onyx: ["Polished", "Backlit-ready"],
  slate: ["Natural cleft", "Honed"],
  sintered: ["Polished", "Matte", "Textured"],
};

const formsByCat = {
  marble: ["slab", "tile", "vanity", "mosaic"],
  granite: ["slab", "countertop", "tile", "paver"],
  quartzite: ["slab", "countertop"],
  quartz: ["slab", "countertop", "vanity"],
  travertine: ["tile", "paver", "mosaic"],
  limestone: ["tile", "slab", "paver"],
  onyx: ["slab", "tile"],
  slate: ["tile", "paver"],
  sintered: ["slab", "countertop"],
};

const grades = ["Premium", "High Standard", "Standard", "Commercial"];

const catPrice = { marble: 85, granite: 48, quartzite: 120, quartz: 62, travertine: 32, limestone: 40, onyx: 160, slate: 22, sintered: 70 };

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

function buildProducts() {
  const out = [];
  for (const sup of suppliers) {
    for (const vid of sup.varieties) {
      const v = varietyById[vid];
      const r = rng(sup.id + vid);
      const formIds = formsByCat[v.cat].filter(() => r() > 0.35);
      if (formIds.length === 0) formIds.push(formsByCat[v.cat][0]);
      for (const fid of formIds) {
        const f = forms.find((x) => x.id === fid);
        const finishes = finishesByCat[v.cat];
        const baseFinish = finishes[Math.floor(r() * finishes.length)];
        const unitPrice = Math.round(catPrice[v.cat] * f.base * (0.75 + r() * 0.6));
        const salePct = r() > 0.8 ? [10, 15, 20, 25][Math.floor(r() * 4)] : 0;
        const off = (n) => Math.round(n * (1 - salePct / 100));
        const tiers = [
          { min: f.moq, max: f.moq * 4 - 1, price: off(unitPrice), was: unitPrice },
          { min: f.moq * 4, max: f.moq * 10 - 1, price: off(unitPrice * 0.9), was: Math.round(unitPrice * 0.9) },
          { min: f.moq * 10, max: null, price: off(unitPrice * 0.82), was: Math.round(unitPrice * 0.82) },
        ];
        out.push({
          id: `${sup.id}--${vid}--${fid}`,
          title: `${v.name} ${baseFinish} ${categoryById[v.cat].name} ${f.name}`,
          varietyId: vid,
          cat: v.cat,
          form: f.name,
          formId: fid,
          unit: f.unit,
          supplierId: sup.id,
          origin: sup.country,
          finishes,
          defaultFinish: baseFinish,
          thicknesses: f.thick,
          moq: f.moq,
          tiers,
          priceFrom: tiers[2].price,
          priceTo: tiers[0].price,
          leadDays: `${f.lead[0]}–${f.lead[1]}`,
          sold: Math.round(200 + r() * 9000),
          rating: Math.round((4 + r()) * 10) / 10,
          samples: r() > 0.25,
          seed: Math.floor(r() * 1000),
          // Slab-yard inventory details shown on cards
          block: 10000 + Math.floor(r() * 2000),
          bundle: 8000 + Math.floor(r() * 9000),
          slabs: 1 + Math.floor(r() * 12),
          grade: grades[Math.floor(r() * grades.length)],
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

export function money(n) {
  return "$" + n.toLocaleString("en-US");
}

export function searchProducts({ q = "", cat = "", countries: cs = [], finish = "", verified = false, maxMoq = null, priceMax = null, onlyNew = false, onlySale = false, sort = "best" }) {
  const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
  let list = products.filter((p) => {
    const sup = supplierById[p.supplierId];
    const hay = `${p.title} ${p.form} ${sup.name} ${p.origin} ${categoryById[p.cat].name}`.toLowerCase();
    if (terms.some((t) => !hay.includes(t))) return false;
    if (cat && p.cat !== cat) return false;
    if (cs.length && !cs.includes(p.origin)) return false;
    if (finish && !p.finishes.includes(finish)) return false;
    if (verified && !sup.verified) return false;
    if (maxMoq != null && p.moq > maxMoq) return false;
    if (priceMax != null && p.priceFrom > priceMax) return false;
    if (onlyNew && !p.isNew) return false;
    if (onlySale && !p.salePct) return false;
    return true;
  });
  const by = {
    best: (a, b) => b.sold * b.rating - a.sold * a.rating,
    priceAsc: (a, b) => a.priceFrom - b.priceFrom,
    priceDesc: (a, b) => b.priceFrom - a.priceFrom,
    rating: (a, b) => b.rating - a.rating,
    moq: (a, b) => a.moq - b.moq,
  }[sort];
  if (by) list = [...list].sort(by);
  return list;
}
