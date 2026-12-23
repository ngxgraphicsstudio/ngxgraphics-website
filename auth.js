
/* =====================================
   NGX GRAPHICS STORE
   CUSTOMER ACCOUNT SYSTEM
   ===================================== */

import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";

import {
  getAuth,
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

/* FIREBASE CONFIGURATION */

const firebaseConfig = {
  apiKey: "AIzaSyCac6yyUzpFWdOuH_KInfm9T-wZ9imBHS8",
  authDomain: "ngx-graphics-store.firebaseapp.com",
  projectId: "ngx-graphics-store",
  storageBucket: "ngx-graphics-store.firebasestorage.app",
  messagingSenderId: "513159732469",
  appId: "1:513159732469:web:11a12152ae6128331239bc",
  measurementId: "G-61Q9J3P2VL"
};

/* INITIALIZE FIREBASE */

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

/* ACCOUNT MENU STYLES */

const accountStyles = document.createElement("style");

accountStyles.textContent = `
.header-account {
  display:flex;
  align-items:center;
  gap:10px;
  position:relative;
}

.account-menu {
  position:relative;
}

.account-name-button {
  background:linear-gradient(100deg,#7027E8,#A855F7);
  color:#fff;
  border:1px solid #A855F7;
  border-radius:10px;
  padding:11px 16px;
  font-weight:800;
  cursor:pointer;
}

.account-dropdown {
  display:none;
  position:absolute;
  right:0;
  top:calc(100% + 12px);
  min-width:190px;
  padding:10px;
  border:1px solid rgba(168,85,247,.4);
  border-radius:13px;
  background:#15132A;
  box-shadow:0 12px 30px rgba(0,0,0,.4);
  z-index:9999;
}

.account-dropdown.open {
  display:block;
}

.account-dropdown a,
.account-dropdown button {
  display:block;
  width:100%;
  padding:12px;
  color:#fff;
  background:transparent;
  border:0;
  border-radius:8px;
  text-align:left;
  text-decoration:none;
  font-size:14px;
  cursor:pointer;
}

.account-dropdown a:hover,
.account-dropdown button:hover {
  background:rgba(112,39,232,.25);
}

.account-dropdown .logout-button {
  color:#FCA5A5;
}

@media(max-width:768px) {
  .header-account {
    flex-wrap:wrap;
  }
}
`;

document.head.appendChild(accountStyles);

/* UPDATE HEADER */

function updateAccountHeader(user) {
  const header = document.querySelector(".header-account");

  if (!header) return;

  if (!user) {
    header.innerHTML = `
      <a href="login.html" class="header-login">Login</a>
      <a href="signup.html" class="header-signup">Sign Up</a>
    `;
    return;
  }

  const displayName =
    user.displayName ||
    user.email.split("@")[0];

  const safeName = String(displayName).replace(
    /[&<>"']/g,
    char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    })[char]
  );

  header.innerHTML = `
    <div class="account-menu">

      <button
        type="button"
        class="account-name-button"
        id="accountMenuButton"
        aria-expanded="false">
        ${safeName} ▾
      </button>

      <div class="account-dropdown" id="accountDropdown">

        <a href="account.html">My Account</a>

        <a href="orders.html">My Orders</a>

        <button
          type="button"
          class="logout-button"
          id="logoutButton">
          Logout
        </button>

      </div>

    </div>
  `;

  const menuButton =
    document.getElementById("accountMenuButton");

  const dropdown =
    document.getElementById("accountDropdown");

  menuButton.addEventListener("click", () => {
    const isOpen = dropdown.classList.toggle("open");

    menuButton.setAttribute(
      "aria-expanded",
      isOpen ? "true" : "false"
    );
  });

  document.addEventListener("click", event => {
    if (!header.contains(event.target)) {
      dropdown.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    }
  });

  document.getElementById("logoutButton")
    .addEventListener("click", async () => {
      try {
        await signOut(auth);
        window.location.href = "index.html";
      } catch (error) {
        alert("Logout failed. Please try again.");
        console.error(error);
      }
    });
}

/* FIREBASE LOGIN STATUS */

onAuthStateChanged(auth, user => {
  updateAccountHeader(user);
});

/* END */
