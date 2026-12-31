/**
 * Catalog page: live search, category/subcategory/price/availability filters and sorting.
 * Filter state is reflected in the URL so searches can be shared or bookmarked.
 */

const Catalog = {
  state: {
    category: "",
    subcategory: "",
    badge: "",
    q: "",
    min: "",
    max: "",
    inStock: false,
    sort: "featured"
  },

  init() {
    this.readURL();
    this.renderFilterOptions();
    this.syncControls();
    this.bindEvents();
    this.render();
  },

  readURL() {
    const params = new URLSearchParams(window.location.search);
    this.state = {
      category: this.validCategory(params.get("category")),
      subcategory: params.get("subcategory") || "",
      badge: ["Featured", "New", "Popular", "Offer"].includes(params.get("badge")) ? params.get("badge") : "",
      q: (params.get("q") || "").trim(),
      min: this.validNumber(params.get("min")),
      max: this.validNumber(params.get("max")),
      inStock: params.get("inStock") === "1",
      sort: ["featured", "price-asc", "price-desc", "newest", "rating", "name"].includes(params.get("sort"))
        ? params.get("sort") : "featured"
    };
    // Clear subcategory if it does not belong to the selected category.
    if (this.state.subcategory && !getSubcategory(this.state.category, this.state.subcategory)) {
      this.state.subcategory = "";
    }
  },

  validCategory(id) {
    return getCategory(id) ? id : "";
  },

  validNumber(value) {
    if (value === null || value === "" || isNaN(Number(value)) || Number(value) < 0) return "";
    return String(Number(value));
  },

  /** Build the HTML for category, subcategory and collection radio filters. */
  renderFilterOptions() {
    const categoryHtml = [`
      <label class="filter-option">
        <input type="radio" name="filter-category" value="" ${!this.state.category ? "checked" : ""}>
        All Categories (${PRODUCTS.length})
      </label>
    `].concat(CATEGORIES.map((cat) => `
      <label class="filter-option">
        <input type="radio" name="filter-category" value="${cat.id}" ${this.state.category === cat.id ? "checked" : ""}>
        ${UI.escapeHtml(cat.name)} (${PRODUCTS.filter((p) => p.category === cat.id).length})
      </label>
    `)).join("");
    document.getElementById("category-filters").innerHTML = categoryHtml;

    const subcategories = this.state.category
      ? getCategory(this.state.category).subcategories
      : getAllSubcategories();

    const subHtml = [`
      <label class="filter-option sub-option">
        <input type="radio" name="filter-subcategory" value="" ${!this.state.subcategory ? "checked" : ""}>
        All Subcategories
      </label>
    `].concat(subcategories.map((sub) => {
      const label = this.state.category ? sub.name : `${sub.categoryName} – ${sub.name}`;
      return `
        <label class="filter-option sub-option">
          <input type="radio" name="filter-subcategory" value="${sub.id}" ${this.state.subcategory === sub.id ? "checked" : ""}>
          ${UI.escapeHtml(label)}
        </label>
      `;
    })).join("");
    document.getElementById("subcategory-filters").innerHTML = subHtml;

    const badges = [
      { value: "", label: "All Collections" },
      { value: "Featured", label: "Featured" },
      { value: "New", label: "New Arrivals" },
      { value: "Popular", label: "Popular" },
      { value: "Offer", label: "Special Offers" }
    ];
    document.getElementById("badge-filters").innerHTML = badges.map((item) => `
      <label class="filter-option">
        <input type="radio" name="filter-badge" value="${item.value}" ${this.state.badge === item.value ? "checked" : ""}>
        ${item.label}
      </label>
    `).join("");
  },

  syncControls() {
    document.getElementById("catalog-search-input").value = this.state.q;
    document.getElementById("min-price").value = this.state.min;
    document.getElementById("max-price").value = this.state.max;
    document.getElementById("in-stock-only").checked = this.state.inStock;
    document.getElementById("sort-select").value = this.state.sort;
  },

  bindEvents() {
    // Sidebar radio filters (delegated because options are re-rendered).
    const panel = document.getElementById("filters-panel");
    panel.addEventListener("change", (event) => {
      const target = event.target;
      if (target.name === "filter-category") {
        this.state.category = target.value;
        this.state.subcategory = "";
        this.renderFilterOptions();
        this.render();
      } else if (target.name === "filter-subcategory") {
        this.state.subcategory = target.value;
        this.render();
      } else if (target.name === "filter-badge") {
        this.state.badge = target.value;
        this.render();
      } else if (target.id === "in-stock-only") {
        this.state.inStock = target.checked;
        this.render();
      }
    });

    // Price range.
    const applyPrice = () => {
      this.state.min = this.validNumber(document.getElementById("min-price").value);
      this.state.max = this.validNumber(document.getElementById("max-price").value);
      if (this.state.min !== "" && this.state.max !== "" && Number(this.state.min) > Number(this.state.max)) {
        UI.toast("Minimum price cannot be greater than maximum price.", "error");
        return;
      }
      this.syncControls();
      this.render();
    };
    document.getElementById("apply-price").addEventListener("click", applyPrice);
    ["min-price", "max-price"].forEach((id) => {
      document.getElementById(id).addEventListener("keydown", (e) => {
        if (e.key === "Enter") applyPrice();
      });
    });

    // Live search in the catalog toolbar (small debounce for smooth typing).
    let searchTimer;
    const searchInput = document.getElementById("catalog-search-input");
    searchInput.addEventListener("input", () => {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => {
        this.state.q = searchInput.value.trim();
        this.render();
      }, 220);
    });
    document.getElementById("catalog-search-btn").addEventListener("click", () => {
      this.state.q = searchInput.value.trim();
      this.render();
    });
    searchInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        this.state.q = searchInput.value.trim();
        this.render();
      }
    });

    // Sorting.
    document.getElementById("sort-select").addEventListener("change", (event) => {
      this.state.sort = event.target.value;
      this.render();
    });

    // Clear all.
    document.getElementById("clear-filters").addEventListener("click", () => this.clearAll());
    document.getElementById("empty-clear").addEventListener("click", () => this.clearAll());

    // Active chip removal (delegated).
    document.getElementById("active-chips").addEventListener("click", (event) => {
      const button = event.target.closest("[data-clear-filter]");
      if (!button) return;
      const key = button.dataset.clearFilter;
      if (key === "price") {
        this.state.min = "";
        this.state.max = "";
      } else {
        this.state[key] = key === "inStock" ? false : "";
      }
      if (key === "category") this.state.subcategory = "";
      this.renderFilterOptions();
      this.syncControls();
      this.render();
    });

    // Mobile filter drawer toggle.
    document.getElementById("mobile-filter-toggle").addEventListener("click", () => {
      const panel = document.getElementById("filters-panel");
      panel.classList.toggle("is-open");
      if (panel.classList.contains("is-open")) panel.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  },

  clearAll() {
    this.state = { category: "", subcategory: "", badge: "", q: "", min: "", max: "", inStock: false, sort: "featured" };
    this.renderFilterOptions();
    this.syncControls();
    this.render();
  },

  /** Filter and sort the product catalog according to state. */
  getResults() {
    const { category, subcategory, badge, q, min, max, inStock, sort } = this.state;
    const keyword = q.toLowerCase();

    const results = PRODUCTS.filter((p) => {
      if (category && p.category !== category) return false;
      if (subcategory && p.subcategory !== subcategory) return false;
      if (badge && p.badge !== badge) return false;
      if (inStock && p.stock <= 0) return false;
      if (min !== "" && p.price < Number(min)) return false;
      if (max !== "" && p.price > Number(max)) return false;
      if (keyword) {
        const categoryName = getCategory(p.category)?.name || "";
        const subName = getSubcategory(p.category, p.subcategory)?.name || "";
        const haystack = `${p.name} ${p.brand} ${p.description} ${categoryName} ${subName}`.toLowerCase();
        if (!haystack.includes(keyword)) return false;
      }
      return true;
    });

    const badgeOrder = { Featured: 0, Popular: 1, New: 2, Offer: 3 };
    results.sort((a, b) => {
      switch (sort) {
        case "price-asc": return a.price - b.price;
        case "price-desc": return b.price - a.price;
        case "newest": return b.added.localeCompare(a.added);
        case "rating": return b.rating - a.rating || b.reviews - a.reviews;
        case "name": return a.name.localeCompare(b.name);
        default:
          return (badgeOrder[a.badge] ?? 9) - (badgeOrder[b.badge] ?? 9) || b.rating - a.rating;
      }
    });
    return results;
  },

  render() {
    const results = this.getResults();
    document.getElementById("catalog-products").innerHTML = results.map(UI.productCardHTML).join("");
    document.getElementById("catalog-empty").hidden = results.length > 0;
    document.getElementById("result-count").textContent = `Showing ${results.length} of ${PRODUCTS.length} product${PRODUCTS.length === 1 ? "" : "s"}`;

    this.renderHeading();
    this.renderChips();
    this.updateURL();
  },

  renderHeading() {
    let title = "All Products";
    let subtitle = "Browse our full range of genuine electronics and electrical supplies.";
    if (this.state.subcategory) {
      const sub = getSubcategory(this.state.category, this.state.subcategory);
      if (sub) {
        title = sub.name;
        subtitle = `Products in ${sub.categoryName} › ${sub.name}`;
      }
    } else if (this.state.category) {
      const cat = getCategory(this.state.category);
      title = cat.name;
      subtitle = cat.description;
    } else if (this.state.badge) {
      const labels = { Featured: "Featured Products", New: "New Arrivals", Popular: "Popular Products", Offer: "Special Offers" };
      title = labels[this.state.badge];
      subtitle = "Handpicked products from our current collection.";
    }
    if (this.state.q) subtitle = `Search results for “${this.state.q}”`;
    document.getElementById("catalog-title").textContent = title;
    document.getElementById("page-crumb").textContent = title;
    document.getElementById("catalog-subtitle").textContent = subtitle;
    document.title = `${title} | Hridoy Electron & Electronic`;
  },

  renderChips() {
    const chips = [];
    if (this.state.category) chips.push({ key: "category", label: getCategory(this.state.category).name });
    if (this.state.subcategory) {
      const sub = getAllSubcategories().find((s) => s.id === this.state.subcategory);
      if (sub) chips.push({ key: "subcategory", label: sub.name });
    }
    if (this.state.badge) chips.push({ key: "badge", label: this.state.badge });
    if (this.state.q) chips.push({ key: "q", label: `Search: ${this.state.q}` });
    if (this.state.min !== "" || this.state.max !== "") {
      chips.push({ key: "price", label: `Price: ${this.state.min || "0"} – ${this.state.max || "∞"}` });
    }
    if (this.state.inStock) chips.push({ key: "inStock", label: "In stock only" });

    const container = document.getElementById("active-chips");
    if (chips.length === 0) {
      container.innerHTML = "";
      return;
    }
    container.innerHTML = chips.map((chip) => `
      <span class="chip">${UI.escapeHtml(chip.label)}
        <button type="button" data-clear-filter="${chip.key}" aria-label="Remove ${UI.escapeHtml(chip.label)} filter">✕</button>
      </span>
    `).join("") + `<button class="filter-clear" type="button" id="chip-clear-all" style="align-self:center">Clear all</button>`;

    document.getElementById("chip-clear-all").addEventListener("click", () => this.clearAll());
  },

  updateURL() {
    const params = new URLSearchParams();
    Object.entries(this.state).forEach(([key, value]) => {
      if (value === "" || value === false || (key === "sort" && value === "featured")) return;
      params.set(key, key === "inStock" ? "1" : value);
    });
    const query = params.toString();
    const url = window.location.pathname + (query ? `?${query}` : "");
    history.replaceState(null, "", url);
  }
};

document.addEventListener("DOMContentLoaded", () => Catalog.init());
