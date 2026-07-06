/* ------------------------------------------------------------------ */
/* UI — shared navbar, footer, toast, and product card rendering       */
/* ------------------------------------------------------------------ */
function renderNavbar() {
  const page = document.body.dataset.page || "";
  const user = Store.getUser();
  const cartCount = Store.cartCount();

  const navLink = (href, id, label) =>
    `<a href="${href}" class="${page === id ? "active" : ""}">${label}</a>`;

  const links = [
    navLink("index.html", "home", "Home"),
    navLink("shop.html", "shop", "Shop"),
    navLink("about.html", "about", "About"),
    navLink("contact.html", "contact", "Contact"),
  ].join("");

  const html = `
    <div class="navbar-inner">
      <a href="index.html" class="logo">Like Girly <em>Stuffs</em></a>
      <div class="nav-links">${links}</div>
      <div class="nav-actions">
        <a class="icon-btn" href="${user ? "profile.html" : "login.html"}" title="${user ? "My account" : "Log in"}">
          <i class="fa-regular fa-user"></i>
        </a>
        <a class="icon-btn" href="cart.html" title="Cart">
          <i class="fa-solid fa-bag-shopping"></i>
          ${cartCount > 0 ? `<span class="cart-badge">${cartCount}</span>` : ""}
        </a>
        <button class="icon-btn mobile-toggle" id="mobileToggle" type="button"><i class="fa-solid fa-bars"></i></button>
      </div>
    </div>
    <div class="mobile-menu" id="mobileMenu">${links}</div>
    <div class="admin-strip"><a href="admin.html" class="${page === "admin" ? "active" : ""}">ADMIN DASHBOARD DEMO &rarr;</a></div>
  `;

  document.getElementById("navbar").innerHTML = html;

  const toggle = document.getElementById("mobileToggle");
  const menu = document.getElementById("mobileMenu");
  if (toggle && menu) {
    toggle.addEventListener("click", () => {
      menu.classList.toggle("open");
      toggle.innerHTML = menu.classList.contains("open")
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';
    });
  }
}

function renderFooter() {
  const html = `
    <div class="footer-grid">
      <div>
        <div class="brand">Like Girly <em>Stuffs</em></div>
        <p>Fashion, unapologetically yours — clothing, shoes, bags, accessories, and beauty for every version of you.</p>
        <div class="social-icons">
          <i class="fa-brands fa-instagram"></i>
          <i class="fa-brands fa-facebook"></i>
          <i class="fa-brands fa-x-twitter"></i>
        </div>
      </div>
      <div class="footer-col">
        <div class="footer-col-title">Shop</div>
        <a href="shop.html?category=clothing">Clothing</a>
        <a href="shop.html?category=shoes">Shoes</a>
        <a href="shop.html?category=bags">Bags</a>
        <a href="shop.html?category=accessories">Accessories</a>
        <a href="shop.html?category=beauty">Beauty</a>
      </div>
      <div class="footer-col">
        <div class="footer-col-title">Support</div>
        <a href="contact.html">Contact Us</a>
        <a href="orders.html">Order Tracking</a>
        <a href="contact.html">Returns</a>
        <a href="shop.html">Size Guide</a>
      </div>
      <div>
        <div class="footer-col-title">Get in touch</div>
        <div class="footer-contact">
          <div><i class="fa-regular fa-envelope"></i> hello@likegirlystuffs.com</div>
          <div><i class="fa-solid fa-phone"></i> +233 55 000 1234</div>
          <div><i class="fa-solid fa-location-dot"></i> Accra, Ghana</div>
        </div>
      </div>
    </div>
    <div class="footer-bottom">&copy; 2026 Like Girly Stuffs &mdash; Academic prototype. No real payments are processed.</div>
  `;
  document.getElementById("footer").innerHTML = html;
}

function showToast(msg) {
  let el = document.getElementById("toast");
  if (!el) {
    el = document.createElement("div");
    el.id = "toast";
    el.className = "toast";
    document.body.appendChild(el);
  }
  el.innerHTML = `<i class="fa-solid fa-check"></i> ${msg}`;
  el.classList.add("show");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => el.classList.remove("show"), 1800);
}

function starsHtml(rating, count) {
  let stars = "";
  for (let i = 1; i <= 5; i++) {
    stars += `<i class="${i <= Math.round(rating) ? "fa-solid" : "fa-regular"} fa-star"></i>`;
  }
  return `<div class="stars">${stars}${count != null ? `<span class="count">(${count})</span>` : ""}</div>`;
}

const cardSelectedVariant = {};

function mediaMarkup(product, variant) {
  if (variant && variant.image) {
    return `<img src="${variant.image}" alt="${product.name} — ${variant.name}" loading="lazy">`;
  }
  if (product.image) {
    return `<img src="${product.image}" alt="${product.name}" loading="lazy">`;
  }
  return illustrationSVG(product.id);
}

function hasPhotoFor(product, variant) {
  return !!((variant && variant.image) || product.image);
}

function productCardHtml(product) {
  const defaultVariant = firstAvailableVariant(product);
  if (defaultVariant) cardSelectedVariant[product.id] = defaultVariant.name;
  const baseHex = defaultVariant ? defaultVariant.hex : PALETTES[0][0];
  const c1 = shadeColor(baseHex, 8);
  const c2 = shadeColor(baseHex, -22);
  const totalStock = productTotalStock(product);
  const hasPhoto = hasPhotoFor(product, defaultVariant);
  return `
    <div class="tag-card" data-product-id="${product.id}" onclick="location.href='product.html?id=${product.id}'">
      <div class="tag-string"></div>
      <div class="tag-body">
        <div class="tag-hole"></div>
        <div class="tag-image ${hasPhoto ? "tag-image-photo" : ""}" id="cardImg-${product.id}" style="background:linear-gradient(135deg, ${c1}, ${c2});color:${baseHex}">
          ${mediaMarkup(product, defaultVariant)}
          ${product.tag ? `<div class="tag-badge">${product.tag}</div>` : ""}
          ${totalStock <= 0 ? `<div class="tag-soldout">Sold out</div>` : ""}
        </div>
        <div class="tag-name">${product.name}</div>
        ${starsHtml(product.rating, product.reviews)}
        ${variantSwatchesPreview(product, defaultVariant)}
        <div class="tag-footer">
          <span class="tag-price">${money(product.price)}</span>
          <button class="tag-add" id="cardAdd-${product.id}" title="Quick add to cart" onclick="event.stopPropagation(); quickAdd(${product.id})" ${totalStock <= 0 ? "disabled" : ""}>
            <i class="fa-solid fa-plus"></i>
          </button>
        </div>
      </div>
    </div>
  `;
}

function variantSwatchesPreview(product, defaultVariant) {
  if (!product.variants || product.variants.length < 2) return "";
  const swatches = product.variants.map((v) =>
    `<span class="card-swatch ${defaultVariant && v.name === defaultVariant.name ? "active" : ""} ${v.stock <= 0 ? "card-swatch-out" : ""}"
           style="background:${v.hex}" title="${v.name}${v.stock <= 0 ? " — out of stock" : ""}"
           onclick="event.stopPropagation(); selectCardVariant(${product.id}, '${v.name.replace(/'/g, "\\'")}', event)"></span>`
  ).join("");
  return `<div class="swatch-row">${swatches}</div>`;
}

/* Swap a product card's illustration tint and quick-add availability when a
   swatch is clicked, without leaving the grid — mirrors the click-to-preview
   pattern on real storefronts. Since the illustration uses currentColor,
   recoloring is just a CSS `color` change, no markup regeneration needed. */
function selectCardVariant(productId, variantName, event) {
  const product = Store.getProduct(productId);
  if (!product) return;
  const variant = product.variants.find((v) => v.name === variantName);
  if (!variant || variant.stock <= 0) return;

  cardSelectedVariant[productId] = variantName;

  const img = document.getElementById(`cardImg-${productId}`);
  if (img) {
    img.style.background = `linear-gradient(135deg, ${shadeColor(variant.hex, 8)}, ${shadeColor(variant.hex, -22)})`;
    img.style.color = variant.hex;
    img.classList.toggle("tag-image-photo", hasPhotoFor(product, variant));
    img.innerHTML = mediaMarkup(product, variant)
      + (product.tag ? `<div class="tag-badge">${product.tag}</div>` : "")
      + (productTotalStock(product) <= 0 ? `<div class="tag-soldout">Sold out</div>` : "");
  }

  const swatchRow = event.target.closest(".swatch-row");
  if (swatchRow) {
    swatchRow.querySelectorAll(".card-swatch").forEach((el) => el.classList.remove("active"));
    event.target.classList.add("active");
  }

  const addBtn = document.getElementById(`cardAdd-${productId}`);
  if (addBtn) addBtn.disabled = variant.stock <= 0;
}

function quickAdd(productId) {
  const product = Store.getProduct(productId);
  if (!product) return;
  const variantName = cardSelectedVariant[productId];
  const variant = (product.variants || []).find((v) => v.name === variantName) || firstAvailableVariant(product);
  if (variant && variant.stock <= 0) { showToast(`${product.name} is out of stock`); return; }
  Store.addToCart(productId, product.sizes ? product.sizes[0] : null, variant ? variant.name : null, 1);
  renderNavbar();
  showToast(`${product.name}${variant ? ` (${variant.name})` : ""} added to bag`);
}

function emptyStateHtml(icon, title, text, actionHtml) {
  return `
    <div class="empty-state">
      <i class="${icon}"></i>
      <h3>${title}</h3>
      <p>${text}</p>
      ${actionHtml || ""}
    </div>
  `;
}

function badgeHtml(status) {
  const cls = status === "Shipped" ? "badge-shipped" : status === "Delivered" ? "badge-delivered" : "badge-processing";
  return `<span class="badge ${cls}">${status}</span>`;
}

function qs(name) {
  return new URLSearchParams(window.location.search).get(name);
}

document.addEventListener("DOMContentLoaded", () => {
  renderNavbar();
  renderFooter();
});
