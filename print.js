const defaultRestaurants = [
  { id: "101-neo", name: "101 Neo", ordering: true },
  { id: "101-tigris", name: "101 Tigris", ordering: true },
  { id: "101-bao", name: "101 Bao", ordering: true },
  { id: "101-bistro", name: "101 Bistro", ordering: true },
  { id: "101-timeout-market", name: "101 Timeout Market", ordering: false },
  { id: "101-czako", name: "101 Czako", ordering: true }
];
const defaultRestaurant = defaultRestaurants[0];
const params = new URLSearchParams(window.location.search);
const restaurantId = params.get("restaurant") || defaultRestaurant.id;
const from = Math.max(1, Number(params.get("from")) || 1);
const to = Math.max(from, Number(params.get("to")) || from);
const grid = document.getElementById("qrGrid");
const title = document.getElementById("sheetTitle");

function readRestaurants() {
  try {
    const saved = JSON.parse(localStorage.getItem("qr-menu:restaurants"));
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

function qrImageUrl(value) {
  return `https://api.qrserver.com/v1/create-qr-code/?size=220x220&margin=12&data=${encodeURIComponent(value)}`;
}

const restaurant = readRestaurants().find(item => item.id === restaurantId) || defaultRestaurant;
title.textContent = `${restaurant.name} QR Codes`;

const cards = [];
for (let table = from; table <= to; table += 1) {
  const menuUrl = new URL("index.html", window.location.href);
  menuUrl.searchParams.set("restaurant", restaurantId);
  menuUrl.searchParams.set("table", table);

  cards.push(`
    <article class="qr-card">
      <h2>${restaurant.name}</h2>
      <p>Table ${table}</p>
      <img src="${qrImageUrl(menuUrl.href)}" alt="QR code for table ${table}" />
      <p class="qr-url">${menuUrl.href}</p>
    </article>
  `);
}

grid.innerHTML = cards.join("");
