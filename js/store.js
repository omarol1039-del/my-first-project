/**
 * localStorage persistence for the shopping cart and placed orders.
 * All storage keys are prefixed using BUSINESS_CONFIG.storagePrefix.
 */

const Store = {
  key(name) {
    return BUSINESS_CONFIG.storagePrefix + name;
  },

  read(name, fallback) {
    try {
      const raw = localStorage.getItem(this.key(name));
      return raw ? JSON.parse(raw) : fallback;
    } catch (error) {
      console.warn("Could not read localStorage:", error);
      return fallback;
    }
  },

  write(name, value) {
    try {
      localStorage.setItem(this.key(name), JSON.stringify(value));
    } catch (error) {
      console.warn("Could not write localStorage:", error);
    }
  },

  /** Returns an array of { id, qty }. */
  getCart() {
    const cart = this.read("cart", []);
    if (!Array.isArray(cart)) return [];
    // Drop items that no longer exist in the catalog, and clamp quantity to stock.
    return cart
      .map((item) => {
        const product = getProductById(item.id);
        if (!product || product.stock <= 0) return null;
        return { id: item.id, qty: Math.max(1, Math.min(Number(item.qty) || 1, product.stock)) };
      })
      .filter(Boolean);
  },

  saveCart(cart) {
    this.write("cart", cart);
    document.dispatchEvent(new CustomEvent("cart:updated"));
  },

  getCartCount() {
    return this.getCart().reduce((sum, item) => sum + item.qty, 0);
  },

  addToCart(productId, qty = 1) {
    const product = getProductById(productId);
    if (!product) return { ok: false, message: "Product not found." };
    if (product.stock <= 0) return { ok: false, message: "This product is currently out of stock." };

    const cart = this.getCart();
    const existing = cart.find((item) => item.id === productId);
    const desiredQty = (existing ? existing.qty : 0) + qty;

    if (desiredQty > product.stock) {
      return { ok: false, message: `Only ${product.stock} unit(s) available in stock.` };
    }

    if (existing) {
      existing.qty = desiredQty;
    } else {
      cart.push({ id: productId, qty });
    }

    this.saveCart(cart);
    return { ok: true, message: `${product.name} added to cart.` };
  },

  updateQty(productId, qty) {
    const product = getProductById(productId);
    if (!product) return { ok: false, message: "Product not found." };

    if (qty <= 0) {
      return this.removeFromCart(productId);
    }
    if (qty > product.stock) {
      return { ok: false, message: `Only ${product.stock} unit(s) available in stock.` };
    }

    const cart = this.getCart();
    const item = cart.find((entry) => entry.id === productId);
    if (!item) return { ok: false, message: "Item is not in your cart." };

    item.qty = qty;
    this.saveCart(cart);
    return { ok: true, message: "Cart updated." };
  },

  removeFromCart(productId) {
    const cart = this.getCart().filter((item) => item.id !== productId);
    this.saveCart(cart);
    return { ok: true, message: "Item removed from cart." };
  },

  clearCart() {
    this.saveCart([]);
  },

  /** Returns cart lines joined with their full product records. */
  getCartDetails() {
    return this.getCart()
      .map((item) => {
        const product = getProductById(item.id);
        if (!product) return null;
        return {
          product,
          qty: item.qty,
          lineTotal: product.price * item.qty
        };
      })
      .filter(Boolean);
  },

  getSubtotal() {
    return this.getCartDetails().reduce((sum, line) => sum + line.lineTotal, 0);
  },

  getDeliveryFee() {
    const subtotal = this.getSubtotal();
    if (subtotal === 0 || subtotal >= BUSINESS_CONFIG.freeDeliveryAbove) return 0;
    return BUSINESS_CONFIG.deliveryFee;
  },

  getTotal() {
    return this.getSubtotal() + this.getDeliveryFee();
  },

  /** Save a completed order locally (no payment is processed). */
  saveOrder(order) {
    const orders = this.read("orders", []);
    orders.unshift(order);
    this.write("orders", orders.slice(0, 20));
  },

  getOrders() {
    return this.read("orders", []);
  },

  saveCustomer(customer) {
    this.write("customer", customer);
  },

  getCustomer() {
    return this.read("customer", { name: "", phone: "", address: "", city: "", notes: "" });
  }
};
