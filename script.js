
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

if (year) {
  year.textContent = new Date().getFullYear();
}

/* NGX SHOPPING CART */

.cart-section {
  background: #080e1a;
  border-top: 1px solid #24344d;
}

.cart-heading {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 15px;
  margin-bottom: 25px;
}

.cart-count {
  color: #8fc3ff;
  background: #398cff18;
  border: 1px solid #398cff55;
  padding: 8px 15px;
  border-radius: 30px;
  font-size: 12px;
}

.cart-items {
  display: grid;
  gap: 12px;
}

.empty-cart {
  padding: 25px;
  color: #aab8ca;
  background: #101b2c;
  border: 1px dashed #334761;
  border-radius: 10px;
  text-align: center;
}

.cart-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 15px;
  padding: 18px;
  background: #101b2c;
  border: 1px solid #293e59;
  border-radius: 10px;
}

.cart-item-info {
  display: grid;
  gap: 5px;
}

.cart-item-info strong {
  font-size: 14px;
}

.cart-item-info span {
  color: #8fc3ff;
  font-size: 12px;
}

.cart-controls {
  display: flex;
  align-items: center;
  gap: 10px;
}

.cart-controls button {
  color: white;
  background: #1b3555;
  border: 1px solid #345477;
  border-radius: 6px;
  padding: 6px 11px;
}

.cart-controls .remove-item {
  color: #ffaaaa;
  background: #8e252522;
  border-color: #a9474766;
  font-size: 11px;
}

.cart-summary {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 25px;
  padding: 20px 0;
  border-top: 1px solid #293e59;
  font-size: 15px;
}

.cart-summary strong {
  color: #8fc3ff;
  font-size: 22px;
}

.checkout-button {
  width: 100%;
  max-width: 380px;
  padding: 15px 20px;
  background: linear-gradient(135deg, #398cff, #1765d5);
  color: white;
  border: 0;
  border-radius: 9px;
  font-weight: 800;
  box-shadow: 0 8px 25px #1677ff30;
}

.checkout-button:disabled {
  opacity: .4;
  cursor: not-allowed;
}

[hidden] {
  display: none !important;
}

@media(max-width: 480px) {
  .cart-item {
    align-items: flex-start;
  }

  .cart-controls {
    flex-wrap: wrap;
  }

  .cart-heading {
    align-items: flex-start;
  }
}
