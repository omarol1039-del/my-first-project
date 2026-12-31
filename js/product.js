/**
 * Product details page: specs, availability, quantity selection, cart and WhatsApp inquiry.
 */

document.addEventListener("DOMContentLoaded", () => {
  const productId = UI.getParam("id");
  const product = getProductById(productId);

  if (!product) {
    document.getElementById("product-not-found").hidden = false;
    document.title = `Product Not Found | ${BUSINESS_CONFIG.shortName}`;
    return;
  }

  renderProduct(product);
  renderRelated(product);
  addStructuredData(product);
  bindActions(product);
});

function renderProduct(product) {
  const category = getCategory(product.category);
  const subcategory = getSubcategory(product.category, product.subcategory);
  const availability = UI.availability(product);
  const discount = UI.discountPercent(product);

  document.getElementById("product-detail").hidden = false;
  document.title = `${product.name} | ${BUSINESS_CONFIG.shortName}`;
  document.querySelector('meta[name="description"]').setAttribute(
    "content",
    `${product.name} — ${UI.formatPrice(product.price)}. ${product.description} Shop at ${BUSINESS_CONFIG.name}.`
  );

  document.getElementById("product-breadcrumb").innerHTML = `
    <a href="index.html">Home</a> ›
    <a href="products.html">All Products</a> ›
    <a href="products.html?category=${category.id}">${UI.escapeHtml(category.name)}</a> ›
    <a href="products.html?category=${category.id}&subcategory=${subcategory.id}">${UI.escapeHtml(subcategory.name)}</a> ›
    <span aria-current="page">${UI.escapeHtml(product.name)}</span>
  `;
  document.getElementById("page-product-title").textContent = subcategory.name;

  const img = document.getElementById("detail-image");
  img.src = product.image;
  img.alt = product.name;

  const badges = [];
  if (product.badge) badges.push(`<span class="product-badge badge--${product.badge.toLowerCase()}">${UI.escapeHtml(product.badge)}</span>`);
  if (discount) badges.push(`<span class="discount-pill">-${discount}% OFF</span>`);
  document.getElementById("detail-badges").innerHTML = badges.join("");

  document.getElementById("detail-brand").textContent = product.brand;
  document.getElementById("detail-title").textContent = product.name;
  document.getElementById("detail-meta").innerHTML = `
    <span aria-label="Rated ${product.rating} out of 5">★ <strong>${product.rating.toFixed(1)}</strong> (${product.reviews} reviews)</span>
    <span>Brand: <strong>${UI.escapeHtml(product.brand)}</strong></span>
    <span>SKU: <strong>${UI.escapeHtml(product.id.toUpperCase())}</strong></span>
    <span>Category: <a href="products.html?category=${category.id}" style="color:var(--blue-600);font-weight:700">${UI.escapeHtml(subcategory.name)}</a></span>
  `;

  document.getElementById("detail-price").textContent = UI.formatPrice(product.price);
  const oldPriceEl = document.getElementById("detail-old-price");
  if (product.oldPrice) {
    oldPriceEl.textContent = UI.formatPrice(product.oldPrice);
    oldPriceEl.hidden = false;
  } else {
    oldPriceEl.hidden = true;
  }
  const saveEl = document.getElementById("detail-save");
  if (discount) {
    saveEl.textContent = `Save ${discount}% (${UI.formatPrice(product.oldPrice - product.price)})`;
    saveEl.hidden = false;
  }

  document.getElementById("detail-description").textContent = product.description;
  const stockEl = document.getElementById("detail-stock");
  stockEl.className = `stock stock--${availability.modifier} detail-stock-row`;
  stockEl.innerHTML = `<span aria-hidden="true">●</span> ${availability.label}`;

  document.getElementById("detail-specs").innerHTML = Object.entries(product.specs).map(([label, value]) => `
    <tr><th scope="row">${UI.escapeHtml(label)}</th><td>${UI.escapeHtml(value)}</td></tr>
  `).join("");

  const qtyInput = document.getElementById("detail-qty");
  qtyInput.max = product.stock;
  qtyInput.value = 1;
  qtyInput.disabled = product.stock <= 0;
  document.getElementById("qty-minus").disabled = product.stock <= 0;
  document.getElementById("qty-plus").disabled = product.stock <= 0;
  document.getElementById("detail-add-cart").disabled = product.stock <= 0;
  document.getElementById("detail-add-cart").textContent = product.stock <= 0 ? "Out of Stock" : "Add to Cart";
  document.getElementById("detail-buy-now").disabled = product.stock <= 0;

  document.getElementById("detail-whatsapp").href = UI.whatsappLink(
    `Hello ${BUSINESS_CONFIG.name}! I am interested in:\nProduct: ${product.name} (${product.id.toUpperCase()})\nPrice: ${UI.formatPrice(product.price)}\nIs it available?`
  );
}

function bindActions(product) {
  const qtyInput = document.getElementById("detail-qty");
  const max = product.stock;

  const setQty = (value) => {
    const clean = Math.max(1, Math.min(parseInt(value, 10) || 1, max));
    qtyInput.value = clean;
  };

  document.getElementById("qty-minus").addEventListener("click", () => setQty(Number(qtyInput.value) - 1));
  document.getElementById("qty-plus").addEventListener("click", () => setQty(Number(qtyInput.value) + 1));
  qtyInput.addEventListener("change", () => setQty(qtyInput.value));

  const addCurrentQty = () => Store.addToCart(product.id, Number(qtyInput.value));

  document.getElementById("detail-add-cart").addEventListener("click", () => {
    const result = addCurrentQty();
    UI.toast(result.message, result.ok ? "success" : "error");
  });

  document.getElementById("detail-buy-now").addEventListener("click", () => {
    const result = addCurrentQty();
    if (!result.ok) {
      UI.toast(result.message, "error");
      return;
    }
    window.location.href = "cart.html";
  });
}

function renderRelated(product) {
  const sameSub = PRODUCTS.filter((p) => p.id !== product.id && p.subcategory === product.subcategory);
  const sameCat = PRODUCTS.filter((p) => p.id !== product.id && p.category === product.category && p.subcategory !== product.subcategory);
  const others = PRODUCTS.filter((p) => p.id !== product.id && p.category !== product.category && p.badge === "Popular");
  const related = [...sameSub, ...sameCat, ...others].slice(0, 4);
  document.getElementById("related-products").innerHTML = related.map(UI.productCardHTML).join("");
}

/** SEO: attach Product JSON-LD structured data. */
function addStructuredData(product) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": product.name,
    "image": product.image,
    "description": product.description,
    "brand": { "@type": "Brand", "name": product.brand },
    "sku": product.id.toUpperCase(),
    "offers": {
      "@type": "Offer",
      "priceCurrency": "BDT",
      "price": product.price,
      "availability": product.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      "seller": { "@type": "Organization", "name": BUSINESS_CONFIG.name }
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": product.rating,
      "reviewCount": product.reviews
    }
  };
  const script = document.createElement("script");
  script.type = "application/ld+json";
  script.textContent = JSON.stringify(data);
  document.head.appendChild(script);
}
