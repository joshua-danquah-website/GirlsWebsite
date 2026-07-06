/* ------------------------------------------------------------------ */
/* CATEGORIES, PALETTES & COLOR HELPERS                                 */
/* ------------------------------------------------------------------ */
const CATEGORIES = [
  { id: "clothing", name: "Clothing", icon: "fa-solid fa-shirt" },
  { id: "shoes", name: "Shoes", icon: "fa-solid fa-shoe-prints" },
  { id: "bags", name: "Bags", icon: "fa-solid fa-bag-shopping" },
  { id: "accessories", name: "Accessories", icon: "fa-solid fa-gem" },
  { id: "beauty", name: "Beauty", icon: "fa-solid fa-wand-magic-sparkles" },
];

/* Fallback two-tone gradients, used only if a product somehow has no variant color */
const PALETTES = [
  ["#A8214D", "#7A1739"],
  ["#C9A15E", "#A8814A"],
  ["#7A5169", "#4E2E42"],
  ["#D98BA0", "#A8214D"],
  ["#5B3A47", "#241119"],
];

/* Emergency fallback catalogue — only used if data/products.json can't be
   fetched (e.g. the site is opened directly from disk instead of a local
   server, which blocks fetch() of local files in some browsers). Run a
   quick local server (`python3 -m http.server`) from the site folder and
   open it via http://localhost:8000 to always load the full catalogue. */
const DEFAULT_PRODUCTS = [
  { id: 1, name: "Rosetta Wrap Dress", category: "clothing", price: 68, rating: 4.8, reviews: 124, tag: "Bestseller",
    desc: "A fluid midi wrap dress cut from soft crepe, finished with a self-tie sash.",
    sizes: ["XS","S","M","L","XL"],
    variants: [{ name: "Berry", hex: "#A8214D", stock: 14 }, { name: "Ivory", hex: "#F1E7DE", stock: 6 }] },
  { id: 4, name: "Coraline Block Heels", category: "shoes", price: 76, rating: 4.7, reviews: 156, tag: "Bestseller",
    desc: "A 7cm block heel with a cushioned footbed, built for dance floors and long days alike.",
    sizes: ["5","6","7","8","9"],
    variants: [{ name: "Black", hex: "#241119", stock: 19 }, { name: "Nude", hex: "#D8B49A", stock: 8 }] },
  { id: 7, name: "Camille Quilted Crossbody", category: "bags", price: 58, rating: 4.6, reviews: 98, tag: null,
    desc: "A compact quilted crossbody with a signature chain strap.",
    sizes: null,
    variants: [{ name: "Blush", hex: "#E8B9C4", stock: 15 }, { name: "Black", hex: "#241119", stock: 20 }] },
  { id: 13, name: "Bloom Tinted Lip Oil", category: "beauty", price: 18, rating: 4.9, reviews: 301, tag: "Bestseller",
    desc: "A glossy, buildable tint infused with jojoba oil.",
    sizes: null,
    variants: [{ name: "Rosewood", hex: "#A8214D", stock: 50 }, { name: "Coral", hex: "#E8785A", stock: 37 }] },
];

function money(n) {
  return "$" + Number(n).toFixed(2);
}

function categoryIcon(catId) {
  const c = CATEGORIES.find((c) => c.id === catId);
  return c ? c.icon : "fa-solid fa-shirt";
}

function categoryName(catId) {
  const c = CATEGORIES.find((c) => c.id === catId);
  return c ? c.name : catId;
}

/* Lighten (positive percent) or darken (negative percent) a hex color,
   used to build a two-tone gradient from a single variant color. */
function shadeColor(hex, percent) {
  const num = parseInt(hex.replace("#", ""), 16);
  let r = (num >> 16) + Math.round(255 * (percent / 100));
  let g = ((num >> 8) & 0x00ff) + Math.round(255 * (percent / 100));
  let b = (num & 0x0000ff) + Math.round(255 * (percent / 100));
  r = Math.max(0, Math.min(255, r));
  g = Math.max(0, Math.min(255, g));
  b = Math.max(0, Math.min(255, b));
  return "#" + (0x1000000 + r * 0x10000 + g * 0x100 + b).toString(16).slice(1);
}

/* Total stock across all variants of a product */
function productTotalStock(product) {
  if (!product.variants || product.variants.length === 0) return 99;
  return product.variants.reduce((s, v) => s + v.stock, 0);
}

/* First variant that still has stock, or the first variant if all are sold out */
function firstAvailableVariant(product) {
  if (!product.variants || product.variants.length === 0) return null;
  return product.variants.find((v) => v.stock > 0) || product.variants[0];
}

function availabilityLabel(stock) {
  if (stock <= 0) return { text: "Out of stock", cls: "avail-out" };
  if (stock <= 5) return { text: `Only ${stock} left`, cls: "avail-low" };
  return { text: "In stock", cls: "avail-in" };
}
