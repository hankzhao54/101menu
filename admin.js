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
const form = document.getElementById("dishForm");
const formTitle = document.getElementById("formTitle");
const cancelEditButton = document.getElementById("cancelEditButton");
const restaurantSelect = document.getElementById("restaurantSelect");
const restaurantNameInput = document.getElementById("restaurantNameInput");
const addRestaurantButton = document.getElementById("addRestaurantButton");
const dishList = document.getElementById("dishList");
const clearButton = document.getElementById("clearButton");
const exportButton = document.getElementById("exportButton");
const importInput = document.getElementById("importInput");
const tableNumber = document.getElementById("tableNumber");
const tableUrl = document.getElementById("tableUrl");
const copyTableUrl = document.getElementById("copyTableUrl");
const openTableUrl = document.getElementById("openTableUrl");
const firstTable = document.getElementById("firstTable");
const lastTable = document.getElementById("lastTable");
const openQrPrint = document.getElementById("openQrPrint");
const toast = document.getElementById("toast");
let editingId = null;
let activeRestaurantId = localStorage.getItem("qr-menu:active-restaurant") || defaultRestaurant.id;

const fields = {
  category: document.getElementById("category"),
  price: document.getElementById("price"),
  image: document.getElementById("image"),
  available: document.getElementById("available"),
  nameEn: document.getElementById("nameEn"),
  descEn: document.getElementById("descEn"),
  tagsEn: document.getElementById("tagsEn"),
  nameHu: document.getElementById("nameHu"),
  descHu: document.getElementById("descHu"),
  tagsHu: document.getElementById("tagsHu")
};

function readDishes() {
  try {
    const key = getDishStorageKey();
    const dishes = JSON.parse(localStorage.getItem(key)) ||
      (activeRestaurantId === defaultRestaurant.id
        ? JSON.parse(localStorage.getItem("qr-menu:custom-dishes"))
        : null);
    return Array.isArray(dishes) ? dishes : [];
  } catch {
    return [];
  }
}

function writeDishes(dishes) {
  localStorage.setItem(getDishStorageKey(), JSON.stringify(dishes));
}

function getDishStorageKey() {
  return `qr-menu:custom-dishes:${activeRestaurantId}`;
}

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

function writeRestaurants(restaurants) {
  localStorage.setItem(
    restaurantStorageKey,
    JSON.stringify(restaurants.filter(item => !defaultRestaurants.some(restaurant => restaurant.id === item.id)))
  );
}

function isValidDish(dish) {
  return dish &&
    typeof dish.id === "string" &&
    typeof dish.category === "string" &&
    Number.isFinite(dish.price) &&
    typeof dish.image === "string" &&
    (typeof dish.available === "boolean" || typeof dish.available === "undefined") &&
    dish.en &&
    typeof dish.en.name === "string" &&
    typeof dish.en.desc === "string" &&
    Array.isArray(dish.en.tags) &&
    dish.hu &&
    typeof dish.hu.name === "string" &&
    typeof dish.hu.desc === "string" &&
    Array.isArray(dish.hu.tags);
}

function splitTags(value) {
  return value
    .split(",")
    .map(tag => tag.trim())
    .filter(Boolean);
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

function slug(value) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 42);
}

function showToast(message) {
  toast.textContent = message;
  toast.hidden = false;
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => {
    toast.hidden = true;
  }, 2200);
}

function renderRestaurants() {
  const restaurants = readRestaurants();
  if (!restaurants.some(item => item.id === activeRestaurantId)) {
    activeRestaurantId = defaultRestaurant.id;
  }

  restaurantSelect.innerHTML = restaurants.map(restaurant => `
    <option value="${escapeHtml(restaurant.id)}" ${restaurant.id === activeRestaurantId ? "selected" : ""}>
      ${escapeHtml(restaurant.name)}${restaurant.ordering === false ? " (menu only)" : ""}
    </option>
  `).join("");
}

function buildTableUrl() {
  const table = tableNumber.value.trim() || "1";
  const url = new URL("index.html", window.location.href);
  url.searchParams.set("restaurant", activeRestaurantId);
  url.searchParams.set("table", table);
  tableUrl.value = url.href;
  openTableUrl.href = url.href;
}

function buildPrintUrl() {
  const from = Math.max(1, Number(firstTable.value) || 1);
  const to = Math.max(from, Number(lastTable.value) || from);
  const url = new URL("print.html", window.location.href);
  url.searchParams.set("restaurant", activeRestaurantId);
  url.searchParams.set("from", from);
  url.searchParams.set("to", to);
  openQrPrint.href = url.href;
}

async function copyText(value) {
  if (navigator.clipboard) {
    await navigator.clipboard.writeText(value);
    return;
  }

  tableUrl.select();
  document.execCommand("copy");
}

function setEditing(dish) {
  editingId = dish.id;
  formTitle.textContent = "Edit dish";
  cancelEditButton.hidden = false;
  fields.category.value = dish.category;
  fields.price.value = dish.price;
  fields.image.value = dish.image;
  fields.available.checked = dish.available !== false;
  fields.nameEn.value = dish.en.name;
  fields.descEn.value = dish.en.desc;
  fields.tagsEn.value = dish.en.tags.join(", ");
  fields.nameHu.value = dish.hu.name;
  fields.descHu.value = dish.hu.desc;
  fields.tagsHu.value = dish.hu.tags.join(", ");
  form.scrollIntoView({ behavior: "smooth", block: "start" });
}

function resetForm() {
  editingId = null;
  formTitle.textContent = "Add dish";
  cancelEditButton.hidden = true;
  form.reset();
}

function switchRestaurant(id) {
  activeRestaurantId = id;
  localStorage.setItem("qr-menu:active-restaurant", activeRestaurantId);
  resetForm();
  renderRestaurants();
  renderList();
  buildTableUrl();
  buildPrintUrl();
}

function renderList() {
  const dishes = readDishes();
  clearButton.disabled = dishes.length === 0;
  exportButton.disabled = dishes.length === 0;

  if (!dishes.length) {
    dishList.innerHTML = '<div class="empty-state">No custom dishes yet.</div>';
    return;
  }

  dishList.innerHTML = dishes.map(dish => `
    <article class="dish-row">
      <img src="${escapeHtml(dish.image)}" alt="${escapeHtml(dish.en.name)}" loading="lazy" />
      <div>
        <h3>${escapeHtml(dish.en.name)}</h3>
        <p>${escapeHtml(dish.en.desc)}</p>
        <div class="dish-row-meta">
          <div>
            <strong>${dish.price.toLocaleString("hu-HU")} Ft</strong>
            <span class="status-badge ${dish.available === false ? "hidden" : ""}">
              ${dish.available === false ? "Hidden" : "Visible"}
            </span>
          </div>
          <div class="row-actions">
            <button class="ghost-button" type="button" data-edit="${escapeHtml(dish.id)}">Edit</button>
            <button class="ghost-button" type="button" data-toggle="${escapeHtml(dish.id)}">
              ${dish.available === false ? "Show" : "Hide"}
            </button>
            <button class="delete-button" type="button" data-delete="${escapeHtml(dish.id)}">Delete</button>
          </div>
        </div>
      </div>
    </article>
  `).join("");
}

form.addEventListener("submit", event => {
  event.preventDefault();

  const idBase = slug(fields.nameEn.value || fields.nameHu.value);
  const dish = {
    id: editingId || `custom-${idBase || Date.now()}`,
    category: fields.category.value,
    price: Number(fields.price.value),
    image: fields.image.value.trim(),
    available: fields.available.checked,
    en: {
      name: fields.nameEn.value.trim(),
      desc: fields.descEn.value.trim(),
      tags: splitTags(fields.tagsEn.value)
    },
    hu: {
      name: fields.nameHu.value.trim(),
      desc: fields.descHu.value.trim(),
      tags: splitTags(fields.tagsHu.value)
    }
  };

  const dishes = readDishes();
  const existingIndex = dishes.findIndex(item => item.id === dish.id);
  if (existingIndex >= 0) {
    dishes[existingIndex] = dish;
  } else {
    dishes.push(dish);
  }
  writeDishes(dishes);
  resetForm();
  renderList();
  showToast("Dish saved. Open Preview to see it in the menu.");
});

dishList.addEventListener("click", event => {
  const editButton = event.target.closest("[data-edit]");
  const toggleButton = event.target.closest("[data-toggle]");
  const deleteButton = event.target.closest("[data-delete]");

  if (editButton) {
    const dish = readDishes().find(item => item.id === editButton.dataset.edit);
    if (dish) setEditing(dish);
  }

  if (toggleButton) {
    const dishes = readDishes();
    const dish = dishes.find(item => item.id === toggleButton.dataset.toggle);
    if (dish) {
      dish.available = dish.available === false;
      writeDishes(dishes);
      renderList();
      showToast(dish.available ? "Dish is visible." : "Dish is hidden.");
    }
  }

  if (deleteButton) {
    writeDishes(readDishes().filter(dish => dish.id !== deleteButton.dataset.delete));
    if (editingId === deleteButton.dataset.delete) resetForm();
    renderList();
    showToast("Dish deleted.");
  }
});

cancelEditButton.addEventListener("click", resetForm);

exportButton.addEventListener("click", () => {
  const json = JSON.stringify(readDishes(), null, 2);
  const url = URL.createObjectURL(new Blob([json], { type: "application/json" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "qr-menu-custom-dishes.json";
  link.click();
  URL.revokeObjectURL(url);
});

importInput.addEventListener("change", async event => {
  const [file] = event.target.files;
  if (!file) return;

  try {
    const imported = JSON.parse(await file.text());
    if (!Array.isArray(imported)) throw new Error("Expected an array.");

    const cleaned = imported.filter(isValidDish);
    writeDishes(cleaned);
    resetForm();
    renderList();
    showToast(`Imported ${cleaned.length} dishes.`);
  } catch {
    showToast("Import failed. Use a valid exported JSON file.");
  } finally {
    importInput.value = "";
  }
});

tableNumber.addEventListener("input", buildTableUrl);
firstTable.addEventListener("input", buildPrintUrl);
lastTable.addEventListener("input", buildPrintUrl);

restaurantSelect.addEventListener("change", event => {
  switchRestaurant(event.target.value);
});

addRestaurantButton.addEventListener("click", () => {
  const name = restaurantNameInput.value.trim();
  if (!name) {
    showToast("Enter a restaurant name first.");
    return;
  }

  const restaurants = readRestaurants();
  const id = `restaurant-${slug(name) || Date.now()}`;
  if (!restaurants.some(item => item.id === id)) {
    restaurants.push({ id, name });
    writeRestaurants(restaurants);
  }

  restaurantNameInput.value = "";
  switchRestaurant(id);
  showToast("Restaurant added.");
});

copyTableUrl.addEventListener("click", async () => {
  try {
    await copyText(tableUrl.value);
    showToast("Table link copied.");
  } catch {
    showToast("Copy failed. Select the URL and copy it manually.");
  }
});

clearButton.addEventListener("click", () => {
  writeDishes([]);
  resetForm();
  renderList();
  showToast("Custom dishes cleared.");
});

renderRestaurants();
buildTableUrl();
buildPrintUrl();
renderList();
