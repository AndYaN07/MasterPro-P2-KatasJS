const albums = [
  "De Mysteriis Dom Sathanas",
  "Reign of Blood",
  "Ride the Lightning",
  "Painkiller",
  "Iron Fist",
];

// Creo la lista con ul > li de forma dinámica
const albumsList = document.querySelector(".albums-list");

for (const album of albums) {
  const li = document.createElement("li");
  li.textContent = album;
  albumsList.appendChild(li);
}
