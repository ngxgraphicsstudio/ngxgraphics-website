
/* =========================================
   NGX GRAPHICS STORE
   PREMIUM STORE - MAIN JAVASCRIPT
   ========================================= */

"use strict";

/* STORE SETTINGS */

const WHATSAPP_NUMBER = "923244683307";
const CART_STORAGE_KEY = "ngx_graphics_cart";

/* PRODUCT DATABASE */

const products = {
  canva: {
    id: "canva",
    name: "Premium Canva Templates",
    category: "Canva Templates",
    price: 19,
    description: "Explore creative and professionally designed Canva templates for your personal and business projects.",
    visual: "visual-blue",
    art: "CANVA"
  },

  cv: {
    id: "cv",
    name: "Professional CV Templates",
    category: "CV Templates",
    price: 15,
    description: "Create a professional first impression with modern and organized CV templates.",
    visual: "visual-purple",
    art: "CV"
  },

  social: {
    id: "social",
    name: "Social Media Kits",
    category: "Social Media",
    price: 29,
    description: "Discover digital resources and creative kits for social media content creation.",
    visual: "visual-green",
    art: "SOCIAL"
  },

  ebooks: {
    id: "ebooks",
    name: "E-books & Novels",
    category: "E-books & Novels",
    price: 12,
    description: "Explore our digital reading collection of e-books and novels.",
    visual: "visual-orange",
    art: "E-BOOKS"
  },

  kids: {
    id: "kids",
    name: "Kids Coloring Books",
    category: "Kids Books",
    price: 9,
    description: "Fun digital coloring and learning books designed for young learners.",
    visual: "visual-pink",
    art: "KIDS"
  }
};

/* HELPERS */

const money = amount => "$" + Number(amount).toFixed(2);

function getProduct(id) {
  return products[id] || null;
}

function getCart() {
  try {
    const saved = localStorage.getItem(CART_STORAGE_KEY);
    const parsed = saved ? JSON.parse(saved) : [];

    if (!Array.isArray(parsed)) return [];

    return parsed.filter(item =>
      products[item.id] &&
      Number.isInteger(item.quantity) &&
      item.quantity > 0
    );
  } catch (error) {
    return [];
  }
}

let cart = getCart();

function saveCart() {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
}

function cartCount() {
  return cart.reduce((sum, item) => sum + item.quantity, 0);
}

function cartTotal() {
  return cart.reduce((sum, item) => {
    const product = getProduct(item.id);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}

/* MOBILE NAVIGATION */

const menuButton = document.getElementById("menuButton");
const nav = document.getElementById("nav");

if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    nav.classList.toggle("open");
  });

  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
    });
  });
}

/* FOOTER YEAR */

const year = document.getElementById("year");

if (year) {
  year.textContent = new Date().getFullYear();
}

/* CART COUNT */

function updateCartCount() {
  document.querySelectorAll("#cartCount, .cart-count").forEach(element => {
    element.textContent = cartCount();
  });
}

/* ADD PRODUCT */

function addToCart(id) {
  const product = getProduct(id);

  if (!product) return;

  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      id: id,
      quantity: 1
    });
  }

  saveCart();
  updateCartCount();
  renderCart();

  return true;
}

/* REMOVE PRODUCT */

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);

  saveCart();
  updateCartCount();
  renderCart();
}

/* CHANGE QUANTITY */

function changeQuantity(id, amount) {
  const item = cart.find(product => product.id === id);

  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    removeFromCart(id);
    return;
  }

  saveCart();
  updateCartCount();
  renderCart();
}

/* RENDER CART */

function renderCart() {
  const container = document.getElementById("cartItems");

  if (!container) {
    updateCartCount();
    return;
  }

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="empty-message">
        <h3>Your Cart Is Empty</h3>
        <p>Explore our store and add your favourite products.</p>
        <br>
        <a href="shop.html" class="btn btn-primary">Explore Products</a>
      </div>
    `;
  } else {
    container.innerHTML = cart.map(item => {
      const product = getProduct(item.id);

      if (!product) return "";

      return `
        <div class="cart-item">

          <div class="cart-item-info">
            <strong>${escapeHTML(product.name)}</strong>
            <span>${money(product.price)} each</span>
          </div>

          <div class="cart-controls">
            <button type="button"
              data-action="minus"
              data-id="${product.id}"
              aria-label="Decrease quantity">−</button>

            <strong>${item.quantity}</strong>

            <button type="button"
              data-action="plus"
              data-id="${product.id}"
              aria-label="Increase quantity">+</button>

            <button type="button"
              class="remove-item"
              data-action="remove"
              data-id="${product.id}">Remove</button>
          </div>

          <strong>${money(product.price * item.quantity)}</strong>

        </div>
      `;
    }).join("");
  }

  const countElement = document.getElementById("cartPageCount");
  const totalElement = document.getElementById("cartTotal");
  const checkoutButton = document.getElementById("checkoutButton");

  if (countElement) {
    countElement.textContent = cartCount();
  }

  if (totalElement) {
    totalElement.textContent = money(cartTotal());
  }

  if (checkoutButton) {
    checkoutButton.disabled = cart.length === 0;
  }

  updateCartCount();
}

/* ADD TO CART BUTTONS */

document.addEventListener("click", event => {

  const addButton = event.target.closest(".add-to-cart");

  if (addButton) {
    const id = addButton.dataset.id;

    if (addToCart(id)) {
      const originalText = addButton.textContent;

      addButton.textContent = "Added ✓";

      setTimeout(() => {
        addButton.textContent = originalText;
      }, 1200);
    }

    return;
  }

  /* CART QUANTITY ACTIONS */

  const actionButton = event.target.closest("[data-action]");

  if (actionButton) {
    const id = actionButton.dataset.id;
    const action = actionButton.dataset.action;

    if (action === "plus") changeQuantity(id, 1);
    if (action === "minus") changeQuantity(id, -1);
    if (action === "remove") removeFromCart(id);

    return;
  }

  /* BUY NOW */

  const buyButton = event.target.closest("[data-buy-now]");

  if (buyButton) {
    const id = buyButton.dataset.buyNow;
    buyNow(id);
  }

});

/* WHATSAPP MESSAGE */

function openWhatsApp(message) {
  const url =
    "https://wa.me/" +
    WHATSAPP_NUMBER +
    "?text=" +
    encodeURIComponent(message);

  window.open(url, "_blank", "noopener");
}

/* BUY NOW - SINGLE PRODUCT */

function buyNow(id) {
  const product = getProduct(id);

  if (!product) return;

  const message = [
    "Hello NGX Graphics!",
    "",
    "I want to order this product:",
    "",
    "Product: " + product.name,
    "Quantity: 1",
    "Price: " + money(product.price),
    "",
    "Please provide order details."
  ].join("\n");

  openWhatsApp(message);
}

/* CART CHECKOUT - ALL PRODUCTS */

const checkoutButton = document.getElementById("checkoutButton");

if (checkoutButton) {
  checkoutButton.addEventListener("click", () => {
    if (cart.length === 0) return;

    const lines = cart.map(item => {
      const product = getProduct(item.id);

      return product
        ? `${product.name} x ${item.quantity} = ${money(product.price * item.quantity)}`
        : "";
    }).filter(Boolean);

    const message = [
      "Hello NGX Graphics!",
      "",
      "I want to place an order:",
      "",
      ...lines,
      "",
      "Total: " + money(cartTotal()),
      "",
      "Please confirm my order."
    ].join("\n");

    openWhatsApp(message);
  });
}

/* HOME SEARCH */

const homeSearchForm = document.getElementById("homeSearchForm");
const searchInput = document.getElementById("productSearch");

if (homeSearchForm) {
  homeSearchForm.addEventListener("submit", event => {
    event.preventDefault();

    const query = searchInput ? searchInput.value.trim() : "";

    window.location.href =
      "search.html?q=" + encodeURIComponent(query);
  });
}

/* SEARCH RESULTS PAGE */

function renderSearchResults() {
  const resultsContainer = document.getElementById("searchResults");

  if (!resultsContainer) return;

  const params = new URLSearchParams(window.location.search);
  const query = (params.get("q") || "").trim().toLowerCase();

  const heading = document.getElementById("searchHeading");

  if (heading) {
    heading.textContent = query
      ? `Search Results for "${query}"`
      : "All Products";
  }

  const matches = Object.values(products).filter(product => {
    const searchable =
      product.name + " " +
      product.category + " " +
      product.description;

    return !query || searchable.toLowerCase().includes(query);
  });

  renderProductCards(resultsContainer, matches);
}

/* PRODUCT CARD GENERATOR */

function renderProductCards(container, list) {
  if (!container) return;

  if (!list.length) {
    container.innerHTML = `
      <div class="empty-message">
        <h3>No Products Found</h3>
        <p>Try another search or explore our full collection.</p>
        <br>
        <a href="shop.html" class="btn btn-primary">View All Products</a>
      </div>
    `;
    return;
  }

  container.innerHTML = list.map(product => `
    <article class="product-card"
      data-id="${product.id}"
      data-category="${product.id}"
      data-price="${product.price}">

      <a href="product.html?id=${product.id}"
        class="product-visual ${product.visual}">

        <span class="product-art">${escapeHTML(product.art)}</span>
        <small>NGX DIGITAL COLLECTION</small>

      </a>

      <div class="product-info">

        <span class="product-category">
          ${escapeHTML(product.category)}
        </span>

        <h3>
          <a href="product.html?id=${product.id}">
            ${escapeHTML(product.name)}
          </a>
        </h3>

        <div class="product-bottom">
          <strong>${money(product.price)}</strong>
          <a href="product.html?id=${product.id}" class="view-product">
            View Details →
          </a>
        </div>

        <button class="btn btn-primary add-to-cart"
          data-id="${product.id}">
          Add to Cart
        </button>

        <button class="btn btn-outline buy-now"
          data-buy-now="${product.id}">
          Buy Now
        </button>

      </div>
    </article>
  `).join("");
}

/* SHOP PAGE */

function renderShop() {
  const grid = document.getElementById("productGrid");

  if (!grid) return;

  renderProductCards(grid, Object.values(products));

  const params = new URLSearchParams(window.location.search);
  const category = params.get("category");

  if (category) {
    filterProducts(category);
  }
}

/* CATEGORY FILTER */

function filterProducts(category) {
  const cards = document.querySelectorAll(".product-card");

  cards.forEach(card => {
    card.hidden =
      category !== "all" &&
      card.dataset.id !== category;
  });

  document.querySelectorAll("[data-filter]").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.filter === category
    );
  });
}

document.querySelectorAll("[data-filter]").forEach(button => {
  button.addEventListener("click", () => {
    filterProducts(button.dataset.filter);
  });
});

/* SORT PRODUCTS */

const sortSelect = document.getElementById("sortProducts");

if (sortSelect) {
  sortSelect.addEventListener("change", () => {
    const grid = document.getElementById("productGrid");

    if (!grid) return;

    let list = Object.values(products);

    const selected = sortSelect.value;

    if (selected === "low") {
      list.sort((a, b) => a.price - b.price);
    }

    if (selected === "high") {
      list.sort((a, b) => b.price - a.price);
    }

    if (selected === "name") {
      list.sort((a, b) => a.name.localeCompare(b.name));
    }

    renderProductCards(grid, list);

    const params = new URLSearchParams(window.location.search);
    const category = params.get("category");

    if (category) filterProducts(category);
  });
}

/* PRODUCT DETAILS PAGE */

function renderProductDetails() {
  const container = document.getElementById("productDetails");

  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");

  const product = getProduct(id);

  if (!product) {
    container.innerHTML = `
      <div class="empty-message">
        <h2>Product Not Found</h2>
        <p>This product may not be available.</p>
        <br>
        <a href="shop.html" class="btn btn-primary">Return to Shop</a>
      </div>
    `;
    return;
  }

  document.title = product.name + " | NGX Graphics Store";

  container.innerHTML = `
    <div class="product-detail">

      <div class="product-detail-visual ${product.visual}">
        <div>
          <div class="product-art">${escapeHTML(product.art)}</div>
          <small>NGX PREMIUM DIGITAL PRODUCT</small>
        </div>
      </div>

      <div class="product-detail-info">

        <span class="eyebrow">
          ${escapeHTML(product.category)}
        </span>

        <h1>${escapeHTML(product.name)}</h1>

        <div class="detail-price">
          ${money(product.price)}
        </div>

        <p>${escapeHTML(product.description)}</p>

        <p>
          <strong>Product Type:</strong> Digital Product
        </p>

        <p>
          <strong>Order Method:</strong> WhatsApp Order
        </p>

        <button class="btn btn-primary add-to-cart"
          data-id="${product.id}">
          Add to Cart
        </button>

        <button class="btn btn-outline buy-now"
          data-buy-now="${product.id}">
          Buy Now
        </button>

        <p>
          <a href="shop.html" class="view-product">
            ← Back to Shop
          </a>
        </p>

      </div>

    </div>
  `;
}

/* NGX CART CHECKOUT */

const checkoutButton = document.getElementById('checkoutButton');

if (checkoutButton) {
  checkoutButton.addEventListener('click', function () {

    const cart = JSON.parse(localStorage.getItem('ngxCart')) || [];

    if (cart.length === 0) {
      alert('Your cart is empty!');
      return;
    }

    let message = 'Hello NGX Graphics! I want to place an order:\n\n';
    let total = 0;

    cart.forEach(item => {
      const product = products.find(p => p.id === item.id);

      if (product) {
        const quantity = Number(item.quantity) || 1;
        const subtotal = product.price * quantity;

        message += product.name + ' x ' + quantity +
          ' = ' + money(subtotal) + '\n';

        total += subtotal;
      }
    });

    message += '\nTotal: ' + money(total);
    message += '\n\nPlease guide me to complete my order.';

    const whatsappURL =
      'https://wa.me/923244683307?text=' +
      encodeURIComponent(message);

    window.open(whatsappURL, '_blank');
  });
}
/* CART PAGE INITIALIZATION */

renderCart();

/* PAGE INITIALIZATION */

renderShop();
renderSearchResults();
renderProductDetails();
updateCartCount();

/* END OF NGX GRAPHICS STORE JAVASCRIPT */
