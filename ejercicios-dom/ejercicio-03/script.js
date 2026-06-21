// 1.1 Crear una lista ul > li con los países
const countries = ["Japón", "Nicaragua", "Suiza", "Australia", "Venezuela"];

const ulPaises = document.createElement("ul");
for (const country of countries) {
  const li = document.createElement("li");
  li.textContent = country;
  ulPaises.appendChild(li);
}
document.body.appendChild(ulPaises);

// 1.2 Eliminar el elemento con clase .fn-remove-me
const eliminar = document.querySelector(".fn-remove-me");
if (eliminar) {
  eliminar.remove();
}

// 1.3 Crear lista ul > li con coches dentro del div data-function="printHere"
const cars = ["Mazda 6", "Ford fiesta", "Audi A4", "Toyota corola"];
const divPrintHere = document.querySelector('[data-function="printHere"]');

const ulCoches = document.createElement("ul");
for (const car of cars) {
  const li = document.createElement("li");
  li.textContent = car;
  ulCoches.appendChild(li);
}
divPrintHere.appendChild(ulCoches);

// 1.4 Crear divs con h4 + img usando este array
const countriesWithImages = [
  { title: "Random title", imgUrl: "https://picsum.photos/300/200?random=1" },
  { title: "Random title", imgUrl: "https://picsum.photos/300/200?random=2" },
  { title: "Random title", imgUrl: "https://picsum.photos/300/200?random=3" },
  { title: "Random title", imgUrl: "https://picsum.photos/300/200?random=4" },
  { title: "Random title", imgUrl: "https://picsum.photos/300/200?random=5" },
];

// Contenedor para tener los bloques juntos y poder borrarlos luego
const galleryContainer = document.createElement("div");
galleryContainer.className = "gallery-container";

for (const item of countriesWithImages) {
  const card = document.createElement("div");
  card.className = "country-card";

  const title = document.createElement("h4");
  title.textContent = item.title;

  const image = document.createElement("img");
  image.src = item.imgUrl;
  image.alt = item.title;

  card.appendChild(title);
  card.appendChild(image);
  galleryContainer.appendChild(card);
}

document.body.appendChild(galleryContainer);

// 1.5 Botón para eliminar el último elemento de la serie de divs
const removeLastButton = document.createElement("button");
removeLastButton.textContent = "Eliminar último";

removeLastButton.addEventListener("click", () => {
  const cards = galleryContainer.querySelectorAll(".country-card");
  const lastCard = cards[cards.length - 1];
  if (lastCard) {
    lastCard.remove();
  }
});

document.body.appendChild(removeLastButton);

// 1.6 Botón por cada div para eliminar ese elemento
const cards = galleryContainer.querySelectorAll(".country-card");
cards.forEach((card) => {
  const removeButton = document.createElement("button");
  removeButton.textContent = "Eliminar este";

  removeButton.addEventListener("click", () => {
    card.remove();
  });

  card.appendChild(removeButton);
});
