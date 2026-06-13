const translations = {
  en: {
    htmlLang: "en",
    nextLanguage: "hu",
    back: "Back",
    switchLanguage: "Switch language",
    close: "Close",
    meta: table => `Table ${table} · Dine in · Ready in 15-20 min`,
    open: "Open",
    search: "Search dishes",
    table: table => `Table ${table}`,
    service: [
      ["No queue", "Scan, order, and send it straight to the kitchen."],
      ["HUF", "Demo prices. Replace these items with your real menu."]
    ],
    yourOrder: "YOUR ORDER",
    viewCart: "View cart",
    cart: "Cart",
    note: "Note",
    notePlaceholder: "E.g. no onion, less salt, extra cutlery",
    subtotal: "Subtotal",
    serviceFee: "Service fee",
    total: "Total",
    submit: "Place order",
    items: count => `${count} item${count === 1 ? "" : "s"}`,
    emptyMenu: "No dishes found",
    emptyCart: "Your cart is empty",
    add: name => `Add ${name}`,
    decrease: "Decrease",
    increase: "Increase",
    tableToast: table => `Table ${table} is linked. In production this comes from the QR code.`,
    chooseFirst: "Choose at least one dish first.",
    submitted: (count, total) => `Order sent: ${count} item${count === 1 ? "" : "s"}, total ${total}.`,
    categories: {
      popular: "Popular",
      starter: "Starters",
      main: "Mains",
      pizza: "Pizza",
      drink: "Drinks",
      dessert: "Desserts"
    }
  },
  hu: {
    htmlLang: "hu",
    nextLanguage: "gb",
    back: "Vissza",
    switchLanguage: "Nyelv váltása",
    close: "Bezárás",
    meta: table => `${table}-es asztal · Helyben fogyasztás · 15-20 perc`,
    open: "Nyitva",
    search: "Ételek keresése",
    table: table => `${table}-es asztal`,
    service: [
      ["Sorban állás nélkül", "Olvassa be, rendeljen, a konyha azonnal megkapja."],
      ["HUF", "Mintaárak. Cserélje le őket a valódi étlapra."]
    ],
    yourOrder: "RENDELÉSE",
    viewCart: "Kosár megnyitása",
    cart: "Kosár",
    note: "Megjegyzés",
    notePlaceholder: "Pl. hagyma nélkül, kevesebb só, extra evőeszköz",
    subtotal: "Részösszeg",
    serviceFee: "Szervizdíj",
    total: "Összesen",
    submit: "Rendelés leadása",
    items: count => `${count} tétel`,
    emptyMenu: "Nincs találat",
    emptyCart: "A kosár üres",
    add: name => `${name} hozzáadása`,
    decrease: "Csökkentés",
    increase: "Növelés",
    tableToast: table => `A ${table}-es asztal van hozzárendelve. Élesben ez a QR-kódból jön.`,
    chooseFirst: "Először válasszon legalább egy ételt.",
    submitted: (count, total) => `Rendelés elküldve: ${count} tétel, összesen ${total}.`,
    categories: {
      popular: "Népszerű",
      starter: "Előételek",
      main: "Főételek",
      pizza: "Pizza",
      drink: "Italok",
      dessert: "Desszertek"
    }
  }
};

const categories = [
  { id: "popular" },
  { id: "starter" },
  { id: "main" },
  { id: "pizza" },
  { id: "drink" },
  { id: "dessert" }
];

let dishes = [
  {
    id: "goulash",
    category: "popular",
    price: 2890,
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=500&q=80",
    en: {
      name: "Hungarian Goulash Soup",
      desc: "Slow-cooked beef, potato, and paprika. A strong QR menu bestseller.",
      tags: ["Signature", "Hot soup"]
    },
    hu: {
      name: "Magyar gulyásleves",
      desc: "Lassan főtt marhahús, burgonya és paprika. Igazi kedvenc a QR étlapon.",
      tags: ["Ajánlat", "Forró leves"]
    }
  },
  {
    id: "caesar",
    category: "starter",
    price: 2490,
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=500&q=80",
    en: {
      name: "Caesar Salad",
      desc: "Romaine lettuce, grilled chicken, parmesan, and garlic croutons.",
      tags: ["Fresh"]
    },
    hu: {
      name: "Caesar saláta",
      desc: "Római saláta, grillezett csirke, parmezán és fokhagymás kruton.",
      tags: ["Friss"]
    }
  },
  {
    id: "duck",
    category: "main",
    price: 5490,
    image: "https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&w=500&q=80",
    en: {
      name: "Seared Duck Breast",
      desc: "Crisp skin, potato purée, red wine sauce, and seasonal vegetables.",
      tags: ["Chef's pick"]
    },
    hu: {
      name: "Rozé kacsamell",
      desc: "Ropogós bőr, burgonyapüré, vörösboros mártás és szezonális zöldségek.",
      tags: ["Séf ajánlata"]
    }
  },
  {
    id: "burger",
    category: "popular",
    price: 3990,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=500&q=80",
    en: {
      name: "Craft Beef Burger",
      desc: "Angus beef, cheddar, caramelized onion, house sauce, and fries.",
      tags: ["Popular", "With fries"]
    },
    hu: {
      name: "Kézműves marhaburger",
      desc: "Angus marhahús, cheddar, karamellizált hagyma, házi szósz és hasábburgonya.",
      tags: ["Népszerű", "Hasábbal"]
    }
  },
  {
    id: "margherita",
    category: "pizza",
    price: 3290,
    image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=500&q=80",
    en: {
      name: "Pizza Margherita",
      desc: "Tomato, mozzarella, basil, and a classic thin crust.",
      tags: ["Vegetarian"]
    },
    hu: {
      name: "Margherita pizza",
      desc: "Paradicsom, mozzarella, bazsalikom és klasszikus vékony tészta.",
      tags: ["Vegetáriánus"]
    }
  },
  {
    id: "diavola",
    category: "pizza",
    price: 3790,
    image: "https://images.unsplash.com/photo-1594007654729-407eedc4be65?auto=format&fit=crop&w=500&q=80",
    en: {
      name: "Spicy Salami Pizza",
      desc: "Salami, chili, smoked cheese, and tomato sauce.",
      tags: ["Spicy"]
    },
    hu: {
      name: "Csípős szalámis pizza",
      desc: "Szalámi, chili, füstölt sajt és paradicsomos alap.",
      tags: ["Csípős"]
    }
  },
  {
    id: "lemonade",
    category: "drink",
    price: 1190,
    image: "https://images.unsplash.com/photo-1621263764928-df1444c5e859?auto=format&fit=crop&w=500&q=80",
    en: {
      name: "House Lemonade",
      desc: "Fresh lemon, mint, and soda. Available with less sugar.",
      tags: ["Cold drink"]
    },
    hu: {
      name: "Házi limonádé",
      desc: "Friss citrom, menta és szóda. Kérhető kevesebb cukorral.",
      tags: ["Hideg ital"]
    }
  },
  {
    id: "espresso",
    category: "drink",
    price: 890,
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=500&q=80",
    en: {
      name: "Double Espresso",
      desc: "Rich double shot, perfect after lunch.",
      tags: ["Coffee"]
    },
    hu: {
      name: "Dupla eszpresszó",
      desc: "Karakteres dupla kávé, ebéd után tökéletes.",
      tags: ["Kávé"]
    }
  },
  {
    id: "pancake",
    category: "dessert",
    price: 2190,
    image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=500&q=80",
    en: {
      name: "Chocolate Pancake",
      desc: "Thin pancake with hazelnut chocolate and vanilla cream.",
      tags: ["Dessert"]
    },
    hu: {
      name: "Csokoládés palacsinta",
      desc: "Vékony palacsinta mogyorós csokoládéval és vaníliakrémmel.",
      tags: ["Desszert"]
    }
  }
];

const defaultRestaurants = [
  { id: "101-neo", name: "101 Neo", ordering: true },
  { id: "101-tigris", name: "101 Tigris", ordering: true },
  { id: "101-bao", name: "101 Bao", ordering: true },
  { id: "101-bistro", name: "101 Bistro", ordering: true },
  { id: "101-timeout-market", name: "101 Timeout Market", ordering: false },
  { id: "101-czako", name: "101 Czako", ordering: true }
];
const defaultRestaurant = defaultRestaurants[0];
const restaurantStorageKey = "qr-menu:restaurants";
const params = new URLSearchParams(window.location.search);
const currentRestaurantId = params.get("restaurant") || defaultRestaurant.id;
const tableNumber = params.get("table") || params.get("asztal") || "11";
const customDishStorageKey = `qr-menu:custom-dishes:${currentRestaurantId}`;

function readRestaurants() {
  try {
    const saved = JSON.parse(localStorage.getItem(restaurantStorageKey));
    const restaurants = Array.isArray(saved) ? saved : [];
    return [...defaultRestaurants, ...restaurants.filter(item =>
      item &&
      !defaultRestaurants.some(restaurant => restaurant.id === item.id) &&
      typeof item.id === "string" &&
      typeof item.name === "string"
    )];
  } catch {
    return defaultRestaurants;
  }
}

const currentRestaurant = readRestaurants().find(item => item.id === currentRestaurantId) || defaultRestaurant;
const orderingEnabled = currentRestaurant.ordering !== false;

function readCustomDishes() {
  try {
    const saved = JSON.parse(localStorage.getItem(customDishStorageKey)) ||
      (currentRestaurantId === defaultRestaurant.id
        ? JSON.parse(localStorage.getItem("qr-menu:custom-dishes"))
        : null);
    if (!Array.isArray(saved)) return [];

    return saved.filter(dish =>
      dish &&
      dish.available !== false &&
      typeof dish.id === "string" &&
      categories.some(category => category.id === dish.category) &&
      Number.isFinite(dish.price) &&
      dish.en &&
      dish.hu
    );
  } catch {
    return [];
  }
}

dishes = [...dishes, ...readCustomDishes()];

const state = {
  language: "en",
  category: "popular",
  query: "",
  cart: new Map()
};

const storageKey = `qr-menu:${currentRestaurantId}:${tableNumber}`;

const money = value => `${value.toLocaleString("hu-HU")} Ft`;
const byId = id => document.getElementById(id);
const t = key => translations[state.language][key];
const localized = dish => dish[state.language];
const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;"
})[char]);

const categoryTabs = byId("categoryTabs");
const menuList = byId("menuList");
const searchInput = byId("searchInput");
const cartBar = byId("cartBar");
const cartCount = byId("cartCount");
const cartTotal = byId("cartTotal");
const cartOverlay = byId("cartOverlay");
const cartDrawer = byId("cartDrawer");
const cartItems = byId("cartItems");
const closeCart = byId("closeCart");
const submitOrder = byId("submitOrder");
const toast = byId("toast");
const languageButton = byId("languageButton");
const orderNote = byId("orderNote");

function loadSavedState() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (!saved) return;

    if (translations[saved.language]) {
      state.language = saved.language;
    }

    if (Array.isArray(saved.cart)) {
      state.cart = new Map(
        saved.cart.filter(([id, count]) =>
          dishes.some(dish => dish.id === id) && Number.isInteger(count) && count > 0
        )
      );
    }

    if (typeof saved.note === "string") {
      orderNote.value = saved.note;
    }
  } catch {
    localStorage.removeItem(storageKey);
  }
}

function saveState() {
  try {
    localStorage.setItem(storageKey, JSON.stringify({
      language: state.language,
      cart: [...state.cart.entries()],
      note: orderNote.value
    }));
  } catch {
    // Ordering still works if browser storage is unavailable.
  }
}

function clearSavedOrder() {
  state.cart.clear();
  orderNote.value = "";
  saveState();
}

function getCartLine(id) {
  const dish = dishes.find(item => item.id === id);
  const count = state.cart.get(id) || 0;
  return { dish, count, total: dish.price * count };
}

function cartStats() {
  const lines = [...state.cart.keys()].map(getCartLine);
  const count = lines.reduce((sum, line) => sum + line.count, 0);
  const subtotal = lines.reduce((sum, line) => sum + line.total, 0);
  const fee = count > 0 ? Math.round(subtotal * 0.1) : 0;
  return { lines, count, subtotal, fee, total: subtotal + fee };
}

function applyStaticText() {
  document.documentElement.lang = t("htmlLang");
  document.title = state.language === "en"
    ? "BarSoft BrandApp - QR Table Order"
    : "BarSoft BrandApp - QR asztali rendelés";

  byId("backButton").setAttribute("aria-label", t("back"));
  languageButton.innerHTML = `<span class="flag-icon flag-${t("nextLanguage")}" aria-hidden="true"></span>`;
  languageButton.setAttribute("aria-label", t("switchLanguage"));
  closeCart.setAttribute("aria-label", t("close"));
  byId("restaurantName").textContent = currentRestaurant.name;
  byId("storeMeta").textContent = t("meta")(tableNumber);
  byId("statusPill").textContent = t("open");
  searchInput.placeholder = t("search");
  byId("tableButton").textContent = t("table")(tableNumber);
  byId("cartBarLabel").textContent = t("viewCart");
  byId("drawerEyebrow").textContent = t("yourOrder");
  byId("drawerTitle").textContent = t("cart");
  byId("noteText").textContent = t("note");
  byId("orderNote").placeholder = t("notePlaceholder");
  byId("subtotalLabel").textContent = t("subtotal");
  byId("feeLabel").textContent = t("serviceFee");
  byId("totalLabel").textContent = t("total");
  submitOrder.textContent = t("submit");

  byId("serviceStrip").innerHTML = t("service").map(([title, body]) => `
    <div>
      <strong>${title}</strong>
      <span>${body}</span>
    </div>
  `).join("");
}

function renderCategories() {
  categoryTabs.innerHTML = categories.map(category => `
    <button class="category-tab ${category.id === state.category ? "active" : ""}" type="button" data-category="${category.id}">
      ${t("categories")[category.id]}
    </button>
  `).join("");
}

function renderMenu() {
  const query = state.query.trim().toLowerCase();
  const visibleCategories = query ? categories : categories.filter(category => category.id === state.category);
  const sections = visibleCategories.map(category => {
    const items = dishes.filter(dish => {
      const text = localized(dish);
      const inCategory = query || dish.category === category.id;
      const matches = !query || `${text.name} ${text.desc} ${text.tags.join(" ")}`.toLowerCase().includes(query);
      return inCategory && matches;
    });

    if (!items.length) return "";

    return `
      <section class="menu-section">
        <div class="section-title">
          <h3>${t("categories")[category.id]}</h3>
          <span>${t("items")(items.length)}</span>
        </div>
        ${items.map(renderDish).join("")}
      </section>
    `;
  }).join("");

  menuList.innerHTML = sections || `<div class="empty-state">${t("emptyMenu")}</div>`;
}

function renderDish(dish) {
  const text = localized(dish);
  const count = state.cart.get(dish.id) || 0;
  const name = escapeHtml(text.name);
  const desc = escapeHtml(text.desc);
  const image = escapeHtml(dish.image);
  const quantityControl = !orderingEnabled
    ? ""
    : count
    ? `
      <div class="dish-stepper" aria-label="${name}">
        <button class="stepper-button" type="button" data-dec="${dish.id}" aria-label="${t("decrease")}">−</button>
        <span>${count}</span>
        <button class="stepper-button" type="button" data-add="${dish.id}" aria-label="${t("increase")}">+</button>
      </div>
    `
    : `<button class="add-button" type="button" data-add="${dish.id}" aria-label="${escapeHtml(t("add")(text.name))}">+</button>`;

  return `
    <article class="dish-card ${count ? "in-cart" : ""}">
      <div class="dish-info">
        <h4>${name}</h4>
        <p>${desc}</p>
        <div class="dish-tags">${text.tags.map(tag => `<span>${escapeHtml(tag)}</span>`).join("")}</div>
        <div class="dish-bottom">
          <span class="price">${money(dish.price)}</span>
          ${quantityControl}
        </div>
      </div>
      <div class="dish-image">
        <img src="${image}" alt="${name}" loading="lazy" />
        <span class="quantity-chip">${count}</span>
      </div>
    </article>
  `;
}

function renderCart() {
  const stats = cartStats();
  cartBar.hidden = !orderingEnabled || stats.count === 0;
  cartCount.textContent = stats.count;
  cartTotal.textContent = money(stats.total);

  cartItems.innerHTML = stats.lines.length ? stats.lines.map(line => {
    const text = localized(line.dish);
    return `
      <div class="cart-line">
        <div>
          <h3>${escapeHtml(text.name)}</h3>
          <p>${money(line.dish.price)} · ${money(line.total)}</p>
        </div>
        <div class="cart-controls">
          <button class="qty-button" type="button" data-dec="${line.dish.id}" aria-label="${t("decrease")}">−</button>
          <span>${line.count}</span>
          <button class="qty-button" type="button" data-add="${line.dish.id}" aria-label="${t("increase")}">+</button>
        </div>
      </div>
    `;
  }).join("") : `<div class="empty-state">${t("emptyCart")}</div>`;

  byId("summarySubtotal").textContent = money(stats.subtotal);
  byId("summaryFee").textContent = money(stats.fee);
  byId("summaryTotal").textContent = money(stats.total);
}

function renderAll() {
  applyStaticText();
  renderCategories();
  renderMenu();
  renderCart();
}

function updateQuantity(id, delta) {
  if (!orderingEnabled) return;

  const next = (state.cart.get(id) || 0) + delta;
  if (next <= 0) {
    state.cart.delete(id);
  } else {
    state.cart.set(id, next);
  }
  saveState();
  renderMenu();
  renderCart();
}

function openCart() {
  if (!orderingEnabled) return;

  cartOverlay.hidden = false;
  cartDrawer.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
}

function closeCartDrawer() {
  cartOverlay.hidden = true;
  cartDrawer.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
}

function showToast(message) {
  toast.textContent = message;
  toast.hidden = false;
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => {
    toast.hidden = true;
  }, 2600);
}

categoryTabs.addEventListener("click", event => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  state.category = button.dataset.category;
  renderCategories();
  renderMenu();
});

document.addEventListener("click", event => {
  const addButton = event.target.closest("[data-add]");
  const decButton = event.target.closest("[data-dec]");
  if (addButton) updateQuantity(addButton.dataset.add, 1);
  if (decButton) updateQuantity(decButton.dataset.dec, -1);
});

searchInput.addEventListener("input", event => {
  state.query = event.target.value;
  renderMenu();
});

languageButton.addEventListener("click", () => {
  state.language = state.language === "en" ? "hu" : "en";
  saveState();
  renderAll();
});

orderNote.addEventListener("input", saveState);

cartBar.addEventListener("click", openCart);
closeCart.addEventListener("click", closeCartDrawer);
cartOverlay.addEventListener("click", closeCartDrawer);

byId("tableButton").addEventListener("click", () => {
  showToast(t("tableToast")(tableNumber));
});

submitOrder.addEventListener("click", () => {
  const stats = cartStats();
  if (!stats.count) {
    showToast(t("chooseFirst"));
    return;
  }
  closeCartDrawer();
  showToast(t("submitted")(stats.count, money(stats.total)));
  clearSavedOrder();
  renderAll();
});

loadSavedState();
if (!orderingEnabled) {
  state.cart.clear();
}
renderAll();
