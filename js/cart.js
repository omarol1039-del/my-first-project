/**
 * Cart page: quantity controls, automatic totals, checkout validation,
 * local order saving and WhatsApp ordering (no fake payment).
 */

let lastOrder = null;

document.addEventListener("DOMContentLoaded", () => {
  restoreCustomerForm();
  bindEvents();
  renderCart();
});

document.addEventListener("cart:updated", () => {
  if (Store.getCart().length > 0) lastOrder = null;
  renderCart();
});

function bindEvents() {
  const items = document.getElementById("cart-items");

  // Quantity +/-, direct input and remove (event delegation).
  items.addEventListener("click", (event) => {
    const qtyBtn = event.target.closest("[data-qty-change]");
    if (qtyBtn) {
      const id = qtyBtn.dataset.id;
      const current = Store.getCart().find((item) => item.id === id)?.qty || 1;
      const next = current + (qtyBtn.dataset.qtyChange === "plus" ? 1 : -1);
      const result = Store.updateQty(id, next);
      if (!result.ok) UI.toast(result.message, "error");
      return;
    }
    const removeBtn = event.target.closest("[data-remove]");
    if (removeBtn) {
      Store.removeFromCart(removeBtn.dataset.remove);
      UI.toast("Item removed from cart.");
    }
  });

  items.addEventListener("change", (event) => {
    const input = event.target.closest("[data-qty-input]");
    if (!input) return;
    const result = Store.updateQty(input.dataset.qtyInput, parseInt(input.value, 10));
    if (!result.ok) UI.toast(result.message, "error");
  });

  // Remember customer details locally between visits.
  document.getElementById("checkout-form").addEventListener("input", (event) => {
    const form = event.target.closest("form");
    Store.saveCustomer(Object.fromEntries(new FormData(form).entries()));
  });

  document.getElementById("place-order").addEventListener("click", placeOrder);
  document.getElementById("whatsapp-order").addEventListener("click", (event) => {
    if (Store.getCartDetails().length === 0 || lastOrder) {
      event.preventDefault();
      return;
    }
    sendOrderOnWhatsApp();
  });
}

function restoreCustomerForm() {
  const saved = Store.getCustomer();
  const form = document.getElementById("checkout-form");
  Object.entries(saved).forEach(([key, value]) => {
    if (form.elements[key]) form.elements[key].value = value || "";
  });
}

function readCustomer() {
  const form = document.getElementById("checkout-form");
  const customer = {};
  for (const [key, value] of new FormData(form).entries()) {
    customer[key] = String(value).trim();
  }
  return customer;
}

function validateCustomer() {
  const customer = readCustomer();
  let field = null;
  let message = "";

  if (customer.name.length < 2) {
    field = "customer-name";
    message = "Please enter your full name.";
  } else if (customer.phone.replace(/\D/g, "").length < 10) {
    field = "customer-phone";
    message = "Please enter a valid phone number (at least 10 digits).";
  } else if (customer.address.length < 5) {
    field = "customer-address";
    message = "Please enter your complete delivery address.";
  }

  if (field) {
    UI.toast(message, "error");
    document.getElementById(field).focus();
    return null;
  }
  return customer;
}

function renderCart() {
  const details = Store.getCartDetails();
  const count = details.reduce((sum, line) => sum + line.qty, 0);
  document.getElementById("cart-item-count").textContent = count;
  document.getElementById("cart-empty").hidden = details.length > 0;
  document.getElementById("checkout-section").hidden = details.length === 0;

  const placeBtn = document.getElementById("place-order");
  const whatsappBtn = document.getElementById("whatsapp-order");
  placeBtn.disabled = details.length === 0 || Boolean(lastOrder);
  whatsappBtn.style.opacity = details.length === 0 || Boolean(lastOrder) ? ".55" : "";
  whatsappBtn.setAttribute("aria-disabled", String(details.length === 0 || Boolean(lastOrder)));

  document.getElementById("cart-items").innerHTML = details.map(({ product, qty, lineTotal }) => `
    <article class="cart-item">
      <a href="product.html?id=${encodeURIComponent(product.id)}"><img class="cart-item-img" src="${UI.escapeHtml(product.image)}" alt="${UI.escapeHtml(product.name)}"></a>
      <div>
        <a class="cart-item-title" href="product.html?id=${encodeURIComponent(product.id)}">${UI.escapeHtml(product.name)}</a>
        <p class="cart-item-meta">${UI.escapeHtml(product.brand)} · ${UI.formatPrice(product.price)} each</p>
        <div class="cart-item-controls">
          <div class="qty-control">
            <button type="button" data-qty-change="minus" data-id="${product.id}" aria-label="Decrease quantity of ${UI.escapeHtml(product.name)}">−</button>
            <label class="sr-only" for="qty-${product.id}">Quantity for ${UI.escapeHtml(product.name)}</label>
            <input id="qty-${product.id}" type="number" value="${qty}" min="1" max="${product.stock}" data-qty-input="${product.id}" inputmode="numeric">
            <button type="button" data-qty-change="plus" data-id="${product.id}" aria-label="Increase quantity of ${UI.escapeHtml(product.name)}">+</button>
          </div>
          <button class="remove-btn" type="button" data-remove="${product.id}">Remove</button>
        </div>
      </div>
      <div class="cart-item-total">
        <strong>${UI.formatPrice(lineTotal)}</strong>
        <small>${qty} × ${UI.formatPrice(product.price)}</small>
      </div>
    </article>
  `).join("");

  const subtotal = Store.getSubtotal();
  const delivery = Store.getDeliveryFee();
  const total = Store.getTotal();
  const remaining = BUSINESS_CONFIG.freeDeliveryAbove - subtotal;

  document.getElementById("summary-rows").innerHTML = `
    <div class="summary-row"><span>Subtotal (${count} item${count === 1 ? "" : "s"})</span><span>${UI.formatPrice(subtotal)}</span></div>
    <div class="summary-row"><span>Delivery Fee</span><span>${delivery === 0 ? "FREE" : UI.formatPrice(delivery)}</span></div>
    <div class="summary-row summary-row--total"><span>Total</span><strong>${UI.formatPrice(total)}</strong></div>
  `;

  const note = document.getElementById("free-delivery-note");
  if (subtotal === 0) {
    note.textContent = `Free delivery on orders above ${UI.formatPrice(BUSINESS_CONFIG.freeDeliveryAbove)}.`;
  } else if (delivery === 0) {
    note.textContent = "🎉 You have unlocked FREE delivery!";
  } else {
    note.textContent = `Add ${UI.formatPrice(remaining)} more to get FREE delivery.`;
  }

  whatsappBtn.href = UI.whatsappLink(buildOrderMessage(readCustomer()));
}

/** Format the complete order text used for WhatsApp. */
function buildOrderMessage(customer, orderId = "") {
  const details = Store.getCartDetails();
  const lines = [
    `Hello ${BUSINESS_CONFIG.name}!`,
    "",
    orderId ? `Order ID: ${orderId}` : "I would like to place the following order:",
    "",
    ...details.map(({ product, qty, lineTotal }, index) =>
      `${index + 1}. ${product.name} × ${qty} = ${UI.formatPrice(lineTotal)}`
    ),
    "",
    `Subtotal: ${UI.formatPrice(Store.getSubtotal())}`,
    `Delivery: ${Store.getDeliveryFee() === 0 ? "FREE" : UI.formatPrice(Store.getDeliveryFee())}`,
    `Total: ${UI.formatPrice(Store.getTotal())}`,
    "",
    "Delivery Details:",
    `Name: ${customer.name || "(please provide)"}`,
    `Phone: ${customer.phone || "(please provide)"}`,
    `Address: ${customer.address || "(please provide)"}`,
    customer.city ? `City/Area: ${customer.city}` : null,
    customer.notes ? `Notes: ${customer.notes}` : null,
    "",
    "Payment: Cash on Delivery"
  ].filter((line) => line !== null);

  return lines.join("\n");
}

function placeOrder() {
  if (Store.getCartDetails().length === 0) return;
  const customer = validateCustomer();
  if (!customer) return;

  const now = new Date();
  const orderId = `HE-${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}-${String(Math.floor(1000 + Math.random() * 9000))}`;

  const order = {
    id: orderId,
    createdAt: now.toISOString(),
    customer,
    items: Store.getCartDetails().map(({ product, qty, lineTotal }) => ({
      id: product.id,
      name: product.name,
      price: product.price,
      qty,
      lineTotal
    })),
    subtotal: Store.getSubtotal(),
    deliveryFee: Store.getDeliveryFee(),
    total: Store.getTotal(),
    paymentMethod: "Cash on Delivery",
    status: "Pending Confirmation"
  };

  Store.saveOrder(order);
  lastOrder = order;
  const message = buildOrderMessage(customer, orderId);
  Store.clearCart();

  const box = document.getElementById("order-confirmation");
  box.hidden = false;
  box.innerHTML = `
    <h3>✅ Order ${orderId} Saved Successfully</h3>
    <p>Thank you, ${UI.escapeHtml(customer.name)}! Your order total is <strong>${UI.formatPrice(order.total)}</strong> (Cash on Delivery). Please send the order details on WhatsApp so our team can confirm delivery.</p>
    <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px">
      <a class="btn btn--whatsapp btn--sm" href="${UI.whatsappLink(message)}" target="_blank" rel="noopener noreferrer">Send This Order on WhatsApp</a>
      <a class="btn btn--outline btn--sm" href="products.html">Continue Shopping</a>
    </div>
  `;
  box.scrollIntoView({ behavior: "smooth", block: "start" });
  UI.toast("Order saved! Send it on WhatsApp to confirm.");
}

function sendOrderOnWhatsApp() {
  if (Store.getCartDetails().length === 0) return;
  const customer = validateCustomer();
  if (!customer) return;
  window.open(UI.whatsappLink(buildOrderMessage(customer)), "_blank", "noopener,noreferrer");
  UI.toast("Opening WhatsApp with your order details...");
}
