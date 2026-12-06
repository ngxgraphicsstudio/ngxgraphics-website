
const menuButton = document.getElementById('menuButton');
const nav = document.getElementById('nav');

if (menuButton && nav) {
  menuButton.addEventListener('click', () => nav.classList.toggle('open'));
  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => nav.classList.remove('open'));
  });
}

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

const products = [
  {name:'Canva Templates', price:500, category:'product'},
  {name:'CV Templates', price:400, category:'product'},
  {name:'Social Media Kits', price:1000, category:'product'},
  {name:'E-books', price:500, category:'product'},
  {name:'Logo Design', price:1500, category:'service'},
  {name:'YouTube Thumbnails', price:800, category:'service'},
  {name:'Social Media Designs', price:800, category:'service'},
  {name:'Posters & Flyers', price:1000, category:'service'}
];

let cart = [];

function formatPrice(price) {
  const currency = document.getElementById('currency').value;
  if (currency === 'USD') {
    return '$' + (price / 280).toFixed(2);
  }
  return 'PKR ' + price.toLocaleString('en-PK');
}

function renderShop() {
  const productBox = document.getElementById('shop-products');
  const serviceBox = document.getElementById('shop-services');

  if (!productBox || !serviceBox) return;

  productBox.innerHTML = '';
  serviceBox.innerHTML = '';

  products.forEach((item, index) => {
    const card = document.createElement('div');
    card.className = 'dark';
    card.style.cssText = 'padding:20px;border-radius:12px;';
    card.innerHTML = `
  <h3>${item.name}</h3>
  <p class="muted">${formatPrice(item.price)}</p>
`;

const addButton = document.createElement('button');
addButton.className = 'btn';
addButton.textContent = 'Add to Cart';
addButton.addEventListener('click', function() {
  addToCart(index);
});
card.appendChild(addButton);

    if (item.category === 'product') {
      productBox.appendChild(card);
    } else {
      serviceBox.appendChild(card);
    }
  });

  renderCart();
}

function addToCart(index) {
  cart.push(products[index]);
  renderCart();
}

function removeFromCart(index) {
  cart.splice(index, 1);
  renderCart();
}

function renderCart() {
  const cartBox = document.getElementById('cart-items');
  const totalBox = document.getElementById('cart-total');

  if (!cartBox || !totalBox) return;

  if (cart.length === 0) {
    cartBox.textContent = 'Your cart is empty.';
  } else {
    cartBox.innerHTML = '';
    cart.forEach((item, index) => {
      const line = document.createElement('p');
      line.textContent = item.name + ' - ' + formatPrice(item.price) + ' ';
      const removeButton = document.createElement('button');
      removeButton.textContent = 'Remove';
      removeButton.onclick = () => removeFromCart(index);
      line.appendChild(removeButton);
      cartBox.appendChild(line);
    });
  }

  const total = cart.reduce((sum, item) => sum + item.price, 0);
  totalBox.textContent = 'Total: ' + formatPrice(total);
}

function checkoutWhatsApp() {
  if (cart.length === 0) {
    alert('Your cart is empty. Please add a product first.');
    return;
  }

  const currency = document.getElementById('currency').value;
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  const order = cart.map(item => item.name + ' - ' + formatPrice(item.price)).join('\n');

  const message = 'Hello NGXGraphics! I want to place an order:\n\n' +
    order + '\n\nTotal: ' + formatPrice(total) +
    '\nCurrency: ' + currency;

  window.open('https://wa.me/923055001501?text=' + encodeURIComponent(message), '_blank');
}

renderShop();
alert('JavaScript is working!');
