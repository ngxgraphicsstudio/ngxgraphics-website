
/* NGX GRAPHICS - PREMIUM STORE */

const menuButton = document.getElementById('menuButton');
const nav = document.getElementById('nav');

if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    nav.classList.toggle('open');
  });

  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
    });
  });
}

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

/* PREMIUM PRODUCTS - USD */

const products = {
  canva: { name: 'Premium Canva Templates', price: 19 },
  cv: { name: 'Professional CV Templates', price: 15 },
  social: { name: 'Social Media Kits', price: 29 },
  ebooks: { name: 'E-books & Novels', price: 12 },
  kids: { name: 'Kids Coloring Books', price: 9 }
};

let cart = [];

const money = amount => '$' + amount.toFixed(2);

function getCart() {
  return document.getElementById('cartItems');
}

function renderCart() {
  const container = getCart();
  if (!container) return;

  container.innerHTML = '';

  if (cart.length === 0) {
    container.innerHTML = '<p class="empty-cart">Your cart is empty.</p>';
  }

  cart.forEach(item => {
    const row = document.createElement('div');
    row.className = 'cart-item';

    row.innerHTML = `
      <div class="cart-item-info">
        <strong>${item.name}</strong>
        <span>${money(item.price)} each</span>
      </div>
      <div class="cart-controls">
        <button data-action="minus" data-id="${item.id}">−</button>
        <span>${item.quantity}</span>
        <button data-action="plus" data-id="${item.id}">+</button>
        <button class="remove-item" data-action="remove" data-id="${item.id}">Remove</button>
      </div>
    `;

    container.appendChild(row);
  });

  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const countElement = document.getElementById('cartCount');
  const totalElement = document.getElementById('cartTotal');

  if (countElement) countElement.textContent = count;
  if (totalElement) totalElement.textContent = money(total);

  const checkout = document.getElementById('checkoutButton');
  if (checkout) checkout.disabled = cart.length === 0;
}

/* ADD TO CART */

document.addEventListener('click', event => {
  const addButton = event.target.closest('.add-to-cart');

  if (addButton) {
    const id = addButton.dataset.id;
    const product = products[id];

    if (!product) return;

    const existing = cart.find(item => item.id === id);

    if (existing) {
      existing.quantity++;
    } else {
      cart.push({
        id,
        name: product.name,
        price: product.price,
        quantity: 1
      });
    }

    renderCart();
    return;
  }

  const actionButton = event.target.closest('[data-action]');
  if (!actionButton) return;

  const id = actionButton.dataset.id;
  const item = cart.find(product => product.id === id);

  if (!item) return;

  if (actionButton.dataset.action === 'plus') item.quantity++;
  if (actionButton.dataset.action === 'minus') item.quantity--;
  if (actionButton.dataset.action === 'remove' || item.quantity <= 0) {
    cart = cart.filter(product => product.id !== id);
  }

  renderCart();
});

/* SEARCH */

const searchInput = document.getElementById('productSearch');

if (searchInput) {
  searchInput.addEventListener('input', () => {
    const query = searchInput.value.toLowerCase();

    document.querySelectorAll('.product-card').forEach(card => {
      card.hidden = !card.textContent.toLowerCase().includes(query);
    });
  });
}

/* CATEGORY FILTER */

document.querySelectorAll('[data-filter]').forEach(button => {
  button.addEventListener('click', () => {
    const category = button.dataset.filter;

    document.querySelectorAll('.product-card').forEach(card => {
      card.hidden =
        category !== 'all' &&
        card.dataset.category !== category;
    });
  });
});

/* SORT */

const sortSelect = document.getElementById('sortProducts');

if (sortSelect) {
  sortSelect.addEventListener('change', () => {
    const grid = document.querySelector('.products-grid');
    if (!grid) return;

    const cards = [...grid.querySelectorAll('.product-card')];

    cards.sort((a, b) => {
      const priceA = Number(a.dataset.price || 0);
      const priceB = Number(b.dataset.price || 0);

      if (sortSelect.value === 'low') return priceA - priceB;
      if (sortSelect.value === 'high') return priceB - priceA;

      return 0;
    });

    cards.forEach(card => grid.appendChild(card));
  });
}

/* WHATSAPP CHECKOUT */

const checkoutButton = document.getElementById('checkoutButton');

if (checkoutButton) {
  checkoutButton.addEventListener('click', () => {
    if (!cart.length) return;

    const lines = cart.map(item =>
      `${item.name} x ${item.quantity} = ${money(item.price * item.quantity)}`
    );

    const total = cart.reduce(
      (sum, item) => sum + item.price * item.quantity, 0
    );

    const message = [
      'Hello NGX Graphics!',
      'I want to place an order:',
      ...lines,
      `Total: ${money(total)}`
    ].join('\n');

    window.open(
      'https://wa.me/923244683307?text=' + encodeURIComponent(message),
      '_blank'
    );
  });
}

renderCart();
