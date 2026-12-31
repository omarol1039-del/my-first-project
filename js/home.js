/**
 * Homepage rendering: categories, product showcases, offers, countdown and contact.
 */

document.addEventListener("DOMContentLoaded", () => {
  // Keep contact details and WhatsApp links in sync with BUSINESS_CONFIG.
  document.querySelectorAll("[data-config]").forEach((el) => {
    const key = el.dataset.config;
    el.textContent = BUSINESS_CONFIG[key];
    if (key === "phone") el.href = BUSINESS_CONFIG.phoneHref;
    if (key === "email") el.href = "mailto:" + BUSINESS_CONFIG.email;
  });
  const heroWhatsApp = document.querySelector("[data-whatsapp-hero]");
  if (heroWhatsApp) {
    heroWhatsApp.href = UI.whatsappLink("Hello Hridoy Electron & Electronic, I would like to place an order.");
  }
  const chatWhatsApp = document.querySelector("[data-whatsapp-chat]");
  if (chatWhatsApp) {
    chatWhatsApp.href = UI.whatsappLink("Hello Hridoy Electron & Electronic, I have a question about a product.");
  }

  // Keep structured data consistent with config.
  const storeSchema = document.querySelector('script[type="application/ld+json"]');
  if (storeSchema) {
    try {
      const data = JSON.parse(storeSchema.textContent);
      data.telephone = BUSINESS_CONFIG.phone;
      data.email = BUSINESS_CONFIG.email;
      data.address.streetAddress = BUSINESS_CONFIG.address.split(",")[0].trim();
      storeSchema.textContent = JSON.stringify(data, null, 2);
    } catch (error) {
      console.warn("Could not update structured data:", error);
    }
  }

  renderCategories();
  renderProductSection("featured-grid", getProductsByBadge("Featured").slice(0, 4));
  renderProductSection("new-grid", getProductsByBadge("New").slice(0, 4));
  renderProductSection("popular-grid", getProductsByBadge("Popular").slice(0, 4));
  renderOfferDeals();
  startCountdown();
  initContactForm();
});

function renderCategories() {
  const container = document.getElementById("category-grid");
  if (!container) return;

  container.innerHTML = CATEGORIES.map((category) => `
    <article class="category-card">
      <div class="category-visual">
        <a href="products.html?category=${category.id}" aria-label="Browse ${UI.escapeHtml(category.name)}">
          <img src="${UI.escapeHtml(category.image)}" alt="${UI.escapeHtml(category.name)}" loading="lazy" width="260" height="190">
        </a>
      </div>
      <div class="category-body">
        <h3>${UI.escapeHtml(category.name)}</h3>
        <p>${UI.escapeHtml(category.description)}</p>
        <div class="subcategory-list">
          ${category.subcategories.map((sub) => `
            <a href="products.html?category=${category.id}&subcategory=${sub.id}">${UI.escapeHtml(sub.name)}</a>
          `).join("")}
        </div>
        <a class="section-link" href="products.html?category=${category.id}">Explore Category →</a>
      </div>
    </article>
  `).join("");
}

function renderProductSection(containerId, products) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = products.map(UI.productCardHTML).join("");
}

function renderOfferDeals() {
  const container = document.getElementById("offer-deals");
  if (!container) return;
  const deals = getProductsByBadge("Offer").slice(0, 4);

  container.innerHTML = deals.map((product) => {
    const discount = UI.discountPercent(product);
    return `
      <article class="deal-card">
        <div class="deal-card-top">
          <img src="${UI.escapeHtml(product.image)}" alt="${UI.escapeHtml(product.name)}" loading="lazy">
          <div>
            <h3><a href="product.html?id=${encodeURIComponent(product.id)}">${UI.escapeHtml(product.name)}</a></h3>
            <span class="stock stock--${UI.availability(product).modifier}">${UI.availability(product).label}</span>
          </div>
        </div>
        <div class="price-row">
          <span class="price-current">${UI.formatPrice(product.price)}</span>
          ${product.oldPrice ? `<s class="price-old">${UI.formatPrice(product.oldPrice)}</s>` : ""}
          ${discount ? `<span class="save-badge">Save ${discount}%</span>` : ""}
        </div>
        <button class="btn btn--primary btn--sm btn--block" type="button" data-add-to-cart="${product.id}" ${product.stock <= 0 ? "disabled" : ""}>
          ${product.stock <= 0 ? "Out of Stock" : "Add to Cart"}
        </button>
      </article>
    `;
  }).join("");
}

/** Countdown until the end of today (resets each day). */
function startCountdown() {
  const container = document.getElementById("offer-countdown");
  if (!container) return;
  const hoursEl = container.querySelector('[data-cd="h"]');
  const minsEl = container.querySelector('[data-cd="m"]');
  const secsEl = container.querySelector('[data-cd="s"]');

  const update = () => {
    const now = new Date();
    const midnight = new Date(now);
    midnight.setHours(24, 0, 0, 0);
    const totalSeconds = Math.max(0, Math.floor((midnight - now) / 1000));
    const h = Math.floor(totalSeconds / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const s = totalSeconds % 60;
    hoursEl.textContent = String(h).padStart(2, "0");
    minsEl.textContent = String(m).padStart(2, "0");
    secsEl.textContent = String(s).padStart(2, "0");
  };

  update();
  setInterval(update, 1000);
}

function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = form.elements.name.value.trim();
    const phone = form.elements.phone.value.trim();
    const message = form.elements.message.value.trim();

    if (!name || !phone || !message) {
      UI.toast("Please fill in all fields.", "error");
      return;
    }

    const text = `Hello ${BUSINESS_CONFIG.name}!\n\nName: ${name}\nPhone: ${phone}\nMessage: ${message}`;
    window.open(UI.whatsappLink(text), "_blank", "noopener,noreferrer");
    UI.toast("Opening WhatsApp with your message...");
    form.reset();
  });
}
