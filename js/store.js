/* ------------------------------------------------------------------ */
/* STORE — localStorage-backed data layer                              */
/* ------------------------------------------------------------------ */
const LS_KEYS = {
  products: "lgs_products",
  cart: "lgs_cart",
  user: "lgs_user",
  orders: "lgs_orders",
};

const Store = {
  _initPromise: null,

  /* Loads the catalogue from data/products.json on first use and seeds
     localStorage with it. Every page must `await Store.init()` once
     before calling any product-related method below. Safe to call
     multiple times — the fetch only happens once per browser session
     unless localStorage is cleared. */
  init() {
    if (this._initPromise) return this._initPromise;
    this._initPromise = (async () => {
      const existing = localStorage.getItem(LS_KEYS.products);
      if (existing) return;
      try {
        const res = await fetch("data/products.json");
        if (!res.ok) throw new Error("Network response was not ok");
        const catalogue = await res.json();
        localStorage.setItem(LS_KEYS.products, JSON.stringify(catalogue));
      } catch (err) {
        console.warn("Could not load data/products.json — falling back to a small built-in catalogue. " +
          "If you opened this file directly from disk, serve it from a local server instead " +
          "(e.g. `python3 -m http.server`) so fetch() can load the real catalogue.", err);
        localStorage.setItem(LS_KEYS.products, JSON.stringify(DEFAULT_PRODUCTS));
      }
    })();
    return this._initPromise;
  },

  /* ---- Products ---- */
  getProducts() {
    const raw = localStorage.getItem(LS_KEYS.products);
    try { return raw ? JSON.parse(raw) : [...DEFAULT_PRODUCTS]; } catch { return [...DEFAULT_PRODUCTS]; }
  },
  saveProducts(products) {
    localStorage.setItem(LS_KEYS.products, JSON.stringify(products));
  },
  getProduct(id) {
    return this.getProducts().find((p) => String(p.id) === String(id));
  },
  addProduct(product) {
    const products = this.getProducts();
    const newProduct = {
      id: Date.now(),
      rating: 5,
      reviews: 0,
      tag: "New",
      sizes: null,
      desc: "Newly added product.",
      variants: [{ name: "Standard", hex: "#A8214D", stock: 20 }],
      ...product,
    };
    products.push(newProduct);
    this.saveProducts(products);
    return newProduct;
  },
  removeProduct(id) {
    const products = this.getProducts().filter((p) => String(p.id) !== String(id));
    this.saveProducts(products);
  },
  /* Adjusts stock for one variant of one product (used when an order is placed) */
  adjustVariantStock(productId, variantName, delta) {
    const products = this.getProducts();
    const product = products.find((p) => String(p.id) === String(productId));
    if (!product || !product.variants) return;
    const variant = product.variants.find((v) => v.name === variantName);
    if (!variant) return;
    variant.stock = Math.max(0, variant.stock + delta);
    this.saveProducts(products);
  },

  /* ---- Cart ---- */
  getCart() {
    const raw = localStorage.getItem(LS_KEYS.cart);
    try { return raw ? JSON.parse(raw) : []; } catch { return []; }
  },
  saveCart(cart) {
    localStorage.setItem(LS_KEYS.cart, JSON.stringify(cart));
  },
  addToCart(productId, size, variantName, qty) {
    const cart = this.getCart();
    const existing = cart.find(
      (i) => String(i.productId) === String(productId) && i.size === size && i.variantName === variantName
    );
    if (existing) existing.qty += qty;
    else cart.push({ productId, size, variantName, qty });
    this.saveCart(cart);
  },
  updateCartQty(productId, size, variantName, qty) {
    const cart = this.getCart().map((i) =>
      String(i.productId) === String(productId) && i.size === size && i.variantName === variantName
        ? { ...i, qty }
        : i
    );
    this.saveCart(cart);
  },
  removeFromCart(productId, size, variantName) {
    const cart = this.getCart().filter(
      (i) => !(String(i.productId) === String(productId) && i.size === size && i.variantName === variantName)
    );
    this.saveCart(cart);
  },
  clearCart() {
    this.saveCart([]);
  },
  cartCount() {
    return this.getCart().reduce((s, i) => s + i.qty, 0);
  },
  cartItemsWithProducts() {
    const products = this.getProducts();
    return this.getCart()
      .map((i) => ({ ...i, product: products.find((p) => String(p.id) === String(i.productId)) }))
      .filter((i) => i.product);
  },

  /* ---- Auth (mock) ---- */
  getUser() {
    const raw = localStorage.getItem(LS_KEYS.user);
    try { return raw ? JSON.parse(raw) : null; } catch { return null; }
  },
  setUser(user) {
    localStorage.setItem(LS_KEYS.user, JSON.stringify(user));
  },
  logout() {
    localStorage.removeItem(LS_KEYS.user);
  },

  /* ---- Orders ---- */
  getOrders() {
    const raw = localStorage.getItem(LS_KEYS.orders);
    try { return raw ? JSON.parse(raw) : []; } catch { return []; }
  },
  saveOrders(orders) {
    localStorage.setItem(LS_KEYS.orders, JSON.stringify(orders));
  },
  addOrder(order) {
    const orders = this.getOrders();
    orders.unshift(order);
    this.saveOrders(orders);
    /* deduct purchased quantities from catalogue stock */
    order.items.forEach((i) => {
      if (i.variantName) this.adjustVariantStock(i.productId, i.variantName, -i.qty);
    });
  },
  updateOrderStatus(id, status) {
    const orders = this.getOrders().map((o) => (o.id === id ? { ...o, status } : o));
    this.saveOrders(orders);
  },
};
