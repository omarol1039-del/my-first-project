/**
 * Shared UI helpers and site chrome (header, footer, product cards, toast).
 * Loaded on every page after config.js, data.js and store.js.
 */

const UI = {
  /** Format a number as Bangladeshi Taka, e.g. ৳24,990 */
  formatPrice(amount) {
    return BUSINESS_CONFIG.currency + Number(amount).toLocaleString("en-BD");
  },

  /** Escape user/URL text before inserting into HTML. */
  escapeHtml(text) {
    return String(text ?? "").replace(/[&<>"']/g, (char) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[char]);
  },

  /** Read a query parameter from the current URL. */
  getParam(name) {
    return new URLSearchParams(window.location.search).get(name) || "";
  },

  /** Discount percentage rounded to a whole number, or 0. */
  discountPercent(product) {
    if (!product.oldPrice || product.oldPrice <= product.price) return 0;
    return Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100);
  },

  /** Availability label and CSS modifier. */
  availability(product) {
    if (product.stock <= 0) return { label: "Out of Stock", modifier: "out" };
    if (product.stock <= 10) return { label: `Low Stock (${product.stock})`, modifier: "low" };
    return { label: `In Stock (${product.stock})`, modifier: "in" };
  },

  /** Build a wa.me link with a pre-filled message. */
  whatsappLink(message) {
    return `https://wa.me/${BUSINESS_CONFIG.whatsapp}?text=${encodeURIComponent(message)}`;
  },

  /** Generate the shared header HTML. */
  headerHTML() {
    const categoryLinks = CATEGORIES.map((category) => `
      <div class="dropdown-col">
        <a class="dropdown-title" href="products.html?category=${category.id}">
          <span aria-hidden="true">${category.icon}</span> ${UI.escapeHtml(category.name)}
        </a>
        ${category.subcategories.map((sub) => `
          <a href="products.html?category=${category.id}&subcategory=${sub.id}">${UI.escapeHtml(sub.name)}</a>
        `).join("")}
      </div>
    `).join("");

    const currentPage = document.body.dataset.page || "";
    const isActive = (key) => (currentPage === key ? " is-active" : "");

    return `
      <a class="skip-link" href="#main-content">Skip to main content</a>
      <div class="topbar">
        <div class="container topbar-inner">
          <div class="topbar-group">
            <span><i class="icon" aria-hidden="true">✆</i> <a href="${BUSINESS_CONFIG.phoneHref}">${UI.escapeHtml(BUSINESS_CONFIG.phone)}</a></span>
            <span class="topbar-hide-sm"><i class="icon" aria-hidden="true">✉</i> <a href="mailto:${BUSINESS_CONFIG.email}">${UI.escapeHtml(BUSINESS_CONFIG.email)}</a></span>
          </div>
          <div class="topbar-group">
            <span class="topbar-hide-sm"><i class="icon" aria-hidden="true">◷</i> ${UI.escapeHtml(BUSINESS_CONFIG.hours)}</span>
            <a class="topbar-whatsapp" href="${UI.whatsappLink("Hello Hridoy Electron & Electronic, I would like to know more about your products.")}" target="_blank" rel="noopener noreferrer">
              <i class="icon" aria-hidden="true">◆</i> WhatsApp Order
            </a>
          </div>
        </div>
      </div>
      <header class="site-header" id="site-header">
        <div class="container header-inner">
          <button class="icon-btn menu-toggle" id="menu-toggle" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="primary-nav">
            <span></span><span></span><span></span>
          </button>

          <a class="brand" href="index.html" aria-label="${UI.escapeHtml(BUSINESS_CONFIG.name)} — Home">
            <span class="brand-mark" aria-hidden="true">
              <svg viewBox="0 0 40 40" width="40" height="40" fill="none">
                <rect width="40" height="40" rx="11" fill="url(#brandGrad)"/>
                <path d="M22.5 7L11 23h8l-1.5 10L29 17h-8l1.5-10z" fill="#fff"/>
                <defs><linearGradient id="brandGrad" x1="0" y1="0" x2="40" y2="40">
                  <stop stop-color="#2563EB"/><stop offset="1" stop-color="#0EA5E9"/>
                </linearGradient></defs>
              </svg>
            </span>
            <span class="brand-text">
              <strong>Hridoy Electron</strong>
              <small>&amp; Electronic</small>
            </span>
          </a>

          <form class="header-search" id="header-search" role="search" action="products.html" method="get">
            <label class="sr-only" for="header-search-input">Search products</label>
            <input id="header-search-input" type="search" name="q" value="${UI.escapeHtml(UI.getParam("q"))}" placeholder="Search phones, chargers, LED lights..." autocomplete="off">
            <button class="header-search-btn" type="submit" aria-label="Search">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
            </button>
          </form>

          <nav class="primary-nav" id="primary-nav" aria-label="Main navigation">
            <button class="nav-close" id="nav-close" type="button" aria-label="Close menu">✕</button>
            <a class="nav-link${isActive("home")}" href="index.html">Home</a>
            <a class="nav-link${isActive("products")}" href="products.html">All Products</a>
            <div class="nav-dropdown">
              <button class="nav-link nav-dropdown-toggle" type="button" aria-expanded="false">
                Categories <span class="chevron" aria-hidden="true">▾</span>
              </button>
              <div class="dropdown-menu" role="menu">${categoryLinks}</div>
            </div>
            <a class="nav-link${isActive("offers")}" href="products.html?badge=Offer">Special Offers</a>
            <a class="nav-link" href="index.html#contact">Contact</a>
            <a class="nav-whatsapp mobile-only" href="${UI.whatsappLink("Hello Hridoy Electron & Electronic, I want to place an order.")}" target="_blank" rel="noopener noreferrer">Order on WhatsApp</a>
          </nav>

          <a class="cart-link" href="cart.html" aria-label="Shopping cart">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/>
              <path d="M2 3h2.5l2.2 11.2a2 2 0 0 0 2 1.6h8.8a2 2 0 0 0 2-1.6L21 7H5.5"/>
            </svg>
            <span class="cart-link-text">Cart</span>
            <span class="cart-count" id="cart-count">0</span>
          </a>
        </div>
      </header>
      <div class="nav-backdrop" id="nav-backdrop" hidden></div>
    `;
  },

  /** Generate the shared footer HTML. */
  footerHTML() {
    const categoryLinks = CATEGORIES.map((category) => `
      <li><a href="products.html?category=${category.id}">${UI.escapeHtml(category.name)}</a></li>
    `).join("");

    return `
      <footer class="site-footer">
        <div class="container footer-grid">
          <div class="footer-about">
            <a class="brand brand--footer" href="index.html">
              <span class="brand-mark" aria-hidden="true">
                <svg viewBox="0 0 40 40" width="36" height="36" fill="none">
                  <rect width="40" height="40" rx="11" fill="url(#brandGradFooter)"/>
                  <path d="M22.5 7L11 23h8l-1.5 10L29 17h-8l1.5-10z" fill="#fff"/>
                  <defs><linearGradient id="brandGradFooter" x1="0" y1="0" x2="40" y2="40">
                    <stop stop-color="#2563EB"/><stop offset="1" stop-color="#0EA5E9"/>
                  </linearGradient></defs>
                </svg>
              </span>
              <span class="brand-text"><strong>Hridoy Electron</strong><small>&amp; Electronic</small></span>
            </a>
            <p>Your trusted destination for genuine mobile phones, accessories and home electrical supplies at fair prices.</p>
            <div class="footer-social">
              <a href="${UI.whatsappLink("Hello Hridoy Electron & Electronic!")}" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">WhatsApp</a>
              <a href="${BUSINESS_CONFIG.phoneHref}" aria-label="Call us">Call</a>
              <a href="mailto:${BUSINESS_CONFIG.email}" aria-label="Email us">Email</a>
            </div>
          </div>

          <div class="footer-col">
            <h3>Categories</h3>
            <ul>${categoryLinks}
              <li><a href="products.html">All Products</a></li>
              <li><a href="products.html?badge=Offer">Special Offers</a></li>
            </ul>
          </div>

          <div class="footer-col">
            <h3>Quick Links</h3>
            <ul>
              <li><a href="index.html">Home</a></li>
              <li><a href="products.html?badge=New">New Arrivals</a></li>
              <li><a href="products.html?badge=Popular">Popular Products</a></li>
              <li><a href="cart.html">Shopping Cart</a></li>
              <li><a href="index.html#why-choose-us">Why Choose Us</a></li>
              <li><a href="index.html#contact">Contact &amp; Support</a></li>
            </ul>
          </div>

          <div class="footer-col">
            <h3>Get in Touch</h3>
            <ul class="footer-contact">
              <li><span aria-hidden="true">📍</span> ${UI.escapeHtml(BUSINESS_CONFIG.address)}</li>
              <li><span aria-hidden="true">✆</span> <a href="${BUSINESS_CONFIG.phoneHref}">${UI.escapeHtml(BUSINESS_CONFIG.phone)}</a></li>
              <li><span aria-hidden="true">✉</span> <a href="mailto:${BUSINESS_CONFIG.email}">${UI.escapeHtml(BUSINESS_CONFIG.email)}</a></li>
              <li><span aria-hidden="true">◷</span> ${UI.escapeHtml(BUSINESS_CONFIG.hours)}</li>
            </ul>
          </div>
        </div>

        <div class="container footer-bottom">
          <p>&copy; ${new Date().getFullYear()} ${UI.escapeHtml(BUSINESS_CONFIG.name)}. All rights reserved.</p>
          <p>Cash on Delivery &amp; WhatsApp Ordering Available</p>
        </div>
      </footer>
    `;
  },

  /** Product card HTML for grids and carousels. */
  productCardHTML(product) {
    const category = getCategory(product.category);
    const subcategory = getSubcategory(product.category, product.subcategory);
    const availability = UI.availability(product);
    const discount = UI.discountPercent(product);
    const badgeLabel = product.badge ? `<span class="product-badge badge--${product.badge.toLowerCase()}">${UI.escapeHtml(product.badge)}</span>` : "";
    const discountLabel = discount ? `<span class="discount-pill">-${discount}%</span>` : "";

    return `
      <article class="product-card">
        <div class="product-media">
          <a href="product.html?id=${encodeURIComponent(product.id)}" aria-label="View ${UI.escapeHtml(product.name)}">
            <img src="${UI.escapeHtml(product.image)}" alt="${UI.escapeHtml(product.name)}" loading="lazy" width="400" height="320">
          </a>
          <div class="product-media-badges">${badgeLabel}${discountLabel}</div>
        </div>
        <div class="product-body">
          <p class="product-category">${UI.escapeHtml(category ? category.name : "")} ${subcategory ? "· " + UI.escapeHtml(subcategory.name) : ""}</p>
          <h3 class="product-title"><a href="product.html?id=${encodeURIComponent(product.id)}">${UI.escapeHtml(product.name)}</a></h3>
          <div class="product-rating" aria-label="Rated ${product.rating} out of 5 from ${product.reviews} reviews">
            <span class="stars" aria-hidden="true">★</span> ${product.rating.toFixed(1)}
            <span class="review-count">(${product.reviews})</span>
          </div>
          <div class="price-row">
            <span class="price-current">${UI.formatPrice(product.price)}</span>
            ${product.oldPrice ? `<s class="price-old">${UI.formatPrice(product.oldPrice)}</s>` : ""}
          </div>
          <p class="stock stock--${availability.modifier}"><span aria-hidden="true">●</span> ${availability.label}</p>
          <div class="product-actions">
            <button class="btn btn--primary btn--sm" type="button" data-add-to-cart="${product.id}" ${product.stock <= 0 ? "disabled" : ""}>
              ${product.stock <= 0 ? "Out of Stock" : "Add to Cart"}
            </button>
            <a class="btn btn--soft btn--sm" href="product.html?id=${encodeURIComponent(product.id)}">Details</a>
          </div>
        </div>
      </article>
    `;
  },

  /** Show a small temporary toast message. */
  toast(message, type = "success") {
    let container = document.getElementById("toast-container");
    if (!container) {
      container = document.createElement("div");
      container.id = "toast-container";
      container.className = "toast-container";
      container.setAttribute("aria-live", "polite");
      document.body.appendChild(container);
    }
    const toast = document.createElement("div");
    toast.className = `toast toast--${type}`;
    toast.textContent = message;
    container.appendChild(toast);
    requestAnimationFrame(() => toast.classList.add("is-visible"));
    setTimeout(() => {
      toast.classList.remove("is-visible");
      setTimeout(() => toast.remove(), 300);
    }, 2800);
  },

  /** Update the cart badge in the header. */
  updateCartBadge() {
    const badge = document.getElementById("cart-count");
    if (badge) badge.textContent = Store.getCartCount();
  },

  /** Wire up shared interactive elements after inserting the header/footer. */
  initShared() {
    this.updateCartBadge();
    document.addEventListener("cart:updated", () => this.updateCartBadge());

    // Delegated Add to Cart buttons anywhere on the page.
    document.addEventListener("click", (event) => {
      const button = event.target.closest("[data-add-to-cart]");
      if (!button) return;
      const result = Store.addToCart(button.dataset.addToCart, 1);
      UI.toast(result.message, result.ok ? "success" : "error");
    });

    // Mobile navigation drawer.
    const menuToggle = document.getElementById("menu-toggle");
    const navClose = document.getElementById("nav-close");
    const nav = document.getElementById("primary-nav");
    const backdrop = document.getElementById("nav-backdrop");

    const setMenu = (open) => {
      nav.classList.toggle("is-open", open);
      backdrop.hidden = !open;
      menuToggle.setAttribute("aria-expanded", String(open));
      document.body.classList.toggle("nav-open", open);
    };

    menuToggle.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
    navClose.addEventListener("click", () => setMenu(false));
    backdrop.addEventListener("click", () => setMenu(false));
    nav.addEventListener("click", (event) => {
      if (event.target.closest("a")) setMenu(false);
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") setMenu(false);
    });

    // Categories dropdown (hover on desktop, tap on mobile/keyboard).
    const dropdownToggle = document.querySelector(".nav-dropdown-toggle");
    const dropdown = document.querySelector(".nav-dropdown");
    dropdownToggle.addEventListener("click", () => {
      const open = dropdown.classList.toggle("is-open");
      dropdownToggle.setAttribute("aria-expanded", String(open));
    });

    // Header search: keep the search term if it is empty (avoid ?q=).
    const headerSearch = document.getElementById("header-search");
    headerSearch.addEventListener("submit", (event) => {
      const input = document.getElementById("header-search-input");
      if (!input.value.trim()) {
        event.preventDefault();
        input.focus();
        UI.toast("Please enter a product name or keyword.", "error");
      }
    });

    // Newsletter form in the footer (saved locally, ready for backend integration).
    const newsletter = document.getElementById("newsletter-form");
    if (newsletter) {
      newsletter.addEventListener("submit", (event) => {
        event.preventDefault();
        const email = newsletter.querySelector("input[type=email]").value.trim();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          UI.toast("Please enter a valid email address.", "error");
          return;
        }
        const subscribers = Store.read("newsletter", []);
        if (!subscribers.includes(email)) {
          subscribers.push(email);
          Store.write("newsletter", subscribers);
        }
        newsletter.reset();
        UI.toast("Thanks for subscribing! Offers will be announced here.");
      });
    }
  }
};

/** Mount the site chrome when DOM is ready. */
document.addEventListener("DOMContentLoaded", () => {
  const headerMount = document.getElementById("site-header-mount");
  const footerMount = document.getElementById("site-footer-mount");
  if (headerMount) headerMount.innerHTML = UI.headerHTML();
  if (footerMount) footerMount.innerHTML = UI.footerHTML();
  UI.initShared();
});
