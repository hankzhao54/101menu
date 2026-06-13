const defaultRestaurant = { id: "urban-bistro", name: "Urban Bistro" };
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
    return [defaultRestaurant, ...restaurants.filter(item =>
      item &&
      item.id !== defaultRestaurant.id &&
      typeof item.id === "string" &&
      typeof item.name === "string"
    )];
  } catch {
    return [defaultRestaurant];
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
